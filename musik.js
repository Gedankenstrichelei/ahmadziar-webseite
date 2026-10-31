/* =======================================================================
   Kern: liest musik-daten.js und zusatz.js und stellt Streaming-Auswahl
   und Songtext-Fenster bereit. Wird von beiden Gestaltungen genutzt.
   ======================================================================= */
(function () {
  'use strict';

  var K = window.Kern = {};
  var ARABISCH = /[؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]/;

  K.reduziert = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  K.hooks = {};

  /* ---------- Helfer ---------- */

  K.leer = function (w) { return typeof w !== 'string' || w.trim() === ''; };
  K.link = function (u) {
    if (K.leer(u)) return null;
    u = u.trim();
    return /^https?:\/\//i.test(u) ? u : null;
  };
  K.el = function (tag, klasse, text) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text != null) e.textContent = text;
    return e;
  };
  K.zweistellig = function (n) { return n < 10 ? '0' + n : String(n); };
  K.istArabisch = function (t) { return ARABISCH.test(t); };
  K.zeile = function (text, tag, klasse) {
    var s = K.el(tag || 'span', klasse || 'zeile', text);
    if (K.istArabisch(text)) { s.lang = 'ar'; s.dir = 'rtl'; s.classList.add('zeile--ar'); }
    return s;
  };
  K.symbol = function (art) {
    var pfade = {
      extern: '<path d="M14 5h5v5M19 5l-8 8M17 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
      plus: '<path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
      play: '<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>',
      text: '<path d="M5 7h14M5 12h14M5 17h9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
      welle: '<path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
    };
    var span = document.createElement('span');
    span.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">' + pfade[art] + '</svg>';
    return span.firstChild;
  };
  K.aussen = function (a) {
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    return a;
  };

  /* ---------- Daten ---------- */

  K.zeilen = function (lyrics) {
    if (K.leer(lyrics)) return [];
    return lyrics.replace(/\r\n?/g, '\n').split('\n').map(function (z) { return z.trim(); });
  };
  K.strophen = function (lyrics) {
    var erg = [], aktuell = [];
    K.zeilen(lyrics).forEach(function (z) {
      if (z === '') { if (aktuell.length) { erg.push(aktuell); aktuell = []; } }
      else aktuell.push(z);
    });
    if (aktuell.length) erg.push(aktuell);
    return erg;
  };

  K.daten = function () {
    var M = window.MUSIK, Z = window.ZUSATZ || {};
    if (!M || !Array.isArray(M.alben) || !M.alben.length) return null;
    var vergeben = {};
    return M.alben.filter(function (a) { return a && typeof a === 'object'; }).map(function (a, ai) {
      var titel = K.leer(a.titel) ? 'Album ' + (ai + 1) : a.titel.trim();
      var basis = titel.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'album';
      var id = 'album-' + basis, n = 2;
      while (vergeben[id]) { id = 'album-' + basis + '-' + n++; }
      vergeben[id] = true;
      var album = {
        titel: titel,
        schluessel: titel.toUpperCase(),
        id: id,
        cover: K.leer(a.cover) ? null : a.cover.trim(),
        streaming: K.link(a.streaming),
        extra: (Z.alben && (Z.alben[titel] || Z.alben[titel.toUpperCase()])) || {},
        tracks: []
      };
      (Array.isArray(a.tracks) ? a.tracks : []).filter(Boolean).forEach(function (t, ti) {
        var nr = Number(t.nr);
        if (!isFinite(nr) || nr <= 0) nr = ti + 1;
        album.tracks.push({
          nr: nr,
          titel: K.leer(t.titel) ? 'Titel ' + nr : t.titel.trim(),
          youtube: K.link(t.youtube),
          lyrics: K.leer(t.lyrics) ? '' : t.lyrics,
          bonus: t.bonus === true,
          album: album
        });
      });
      album.mitText = album.tracks.filter(function (t) { return t.lyrics; });
      return album;
    });
  };

  K.metaText = function (album) {
    var bonus = album.tracks.filter(function (t) { return t.bonus; }).length;
    var regulaer = album.tracks.length - bonus;
    var s = regulaer + (regulaer === 1 ? ' Lied' : ' Lieder');
    if (bonus) s += ' und ' + bonus + (bonus === 1 ? ' Bonustrack' : ' Bonustracks');
    return s;
  };

  K.finde = function (alben, cfg) {
    if (!cfg) return null;
    var album = alben.filter(function (a) { return a.titel.toUpperCase() === String(cfg.album).toUpperCase(); })[0];
    if (!album) return null;
    var track = album.tracks.filter(function (t) { return t.nr === Number(cfg.lied); })[0];
    if (!track || !track.lyrics) return null;
    var zeilen = K.zeilen(track.lyrics), start = zeilen.indexOf(String(cfg.ab).trim());
    if (start < 0) return null;
    var erg = [];
    for (var i = start; i < zeilen.length && erg.length < (Number(cfg.zeilen) || 1); i++) {
      if (zeilen[i]) erg.push(zeilen[i]);
    }
    return { album: album, track: track, zeilen: erg };
  };

  K.anriss = function (track) {
    var z = K.zeilen(track.lyrics).filter(function (s) { return s && !K.istArabisch(s) && s.split(/\s+/).length >= 4; });
    return z[0] || '';
  };

  /* ---------- Streaming ---------- */

  var PLATTFORMEN = [
    { id: 'spotify', name: 'Spotify', suche: function (q) { return 'https://open.spotify.com/search/' + encodeURIComponent(q); } },
    { id: 'appleMusic', name: 'Apple Music', suche: function (q) { return 'https://music.apple.com/de/search?term=' + encodeURIComponent(q); } },
    { id: 'amazonMusic', name: 'Amazon Music', suche: function (q) { return 'https://music.amazon.de/search/' + encodeURIComponent(q); } },
    { id: 'youtubeMusic', name: 'YouTube Music', suche: function (q) { return 'https://music.youtube.com/search?q=' + encodeURIComponent(q); } },
    { id: 'deezer', name: 'Deezer', suche: function (q) { return 'https://www.deezer.com/de/search/' + encodeURIComponent(q); } }
  ];

  K.plattformen = function (album, track) {
    var Z = window.ZUSATZ || {};
    var kuenstler = K.leer(Z.kuenstler) ? 'Ahmad Ziar Samimi' : Z.kuenstler.trim();
    var begriff = track ? track.titel.replace(/\s*\(cover\)\s*/i, ' ').trim() : album.titel;
    return PLATTFORMEN.map(function (p) {
      var direkt = track ? null : K.link(album.extra[p.id]);
      return { id: p.id, name: p.name, url: direkt || p.suche(kuenstler + ' ' + begriff) };
    });
  };

  /* ---------- Fenster (Streaming-Auswahl und Songtext) ---------- */

  var gesperrt = 0;
  function sperren() { gesperrt++; document.documentElement.classList.add('ist-gesperrt'); }
  function entsperren() { gesperrt = Math.max(0, gesperrt - 1); if (!gesperrt) document.documentElement.classList.remove('ist-gesperrt'); }

  function fensterOeffnen(d, ausloeser) {
    d._ausloeser = ausloeser || null;
    if (d.open) return;
    if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', '');
    sperren();
  }
  function fensterSchliessen(d) {
    if (!d.open) return;
    if (typeof d.close === 'function') d.close(); else { d.removeAttribute('open'); d.dispatchEvent(new Event('close')); }
  }
  function fensterVorbereiten(d) {
    d.addEventListener('close', function () {
      entsperren();
      var a = d._ausloeser;
      if (a && document.contains(a) && a.focus) a.focus({ preventScroll: true });
    });
    d.addEventListener('click', function (e) { if (e.target === d) fensterSchliessen(d); });
    Array.prototype.forEach.call(d.querySelectorAll('[data-schliessen]'), function (b) {
      b.addEventListener('click', function () { fensterSchliessen(d); });
    });
  }

  var st = {}, sx = {};

  K.oeffneStreamen = function (album, track, ausloeser) {
    if (!st.d) return;
    st.ueber.textContent = track ? '„' + track.titel + '“ aus dem Album ' + album.titel : 'Album ' + album.titel;
    st.d.setAttribute('data-album', album.schluessel);
    st.liste.innerHTML = '';
    K.plattformen(album, track).forEach(function (p) {
      var li = K.el('li');
      var a = K.aussen(K.el('a', 'plattform plattform--' + p.id));
      a.href = p.url;
      a.appendChild(K.el('span', 'plattform__name', p.name));
      a.appendChild(K.symbol('extern'));
      a.setAttribute('aria-label', (track ? '„' + track.titel + '“' : 'Album ' + album.titel) + ' auf ' + p.name + ' hören (öffnet einen neuen Tab)');
      li.appendChild(a);
      st.liste.appendChild(li);
    });
    if (album.streaming) {
      st.alle.hidden = false;
      st.alle.href = album.streaming;
      st.alle.querySelector('span').textContent = track ? 'Album ' + album.titel + ' auf allen Plattformen' : 'Alle Plattformen auf einer Seite';
    } else {
      st.alle.hidden = true;
    }
    fensterOeffnen(st.d, ausloeser);
  };

  function songtextZeigen(album, pos) {
    var track = album.mitText[pos];
    sx.album = album; sx.pos = pos;
    sx.d.setAttribute('data-album', album.schluessel);
    sx.herkunft.textContent = 'Album ' + album.titel + ', Titel ' + track.nr;
    sx.titel.textContent = track.titel;
    sx.text.innerHTML = '';
    K.strophen(track.lyrics).forEach(function (str, si) {
      var p = K.el('p', 'strophe');
      str.forEach(function (z) { p.appendChild(K.zeile(z)); });
      p.style.setProperty('--i', si);
      sx.text.appendChild(p);
    });
    sx.text.scrollTop = 0;
    if (track.youtube) { sx.yt.hidden = false; sx.yt.href = track.youtube; } else { sx.yt.hidden = true; }
    Array.prototype.forEach.call(sx.weiter, function (k) {
      var r = Number(k.getAttribute('data-richtung')), ziel = album.mitText[pos + r];
      k.hidden = !ziel;
      var t = k.querySelector('.weiter__titel');
      if (t) t.textContent = ziel ? ziel.titel : '';
      if (ziel) k.setAttribute('aria-label', (r < 0 ? 'Vorheriges Lied: ' : 'Nächstes Lied: ') + ziel.titel);
    });
    if (K.hooks.songtext) K.hooks.songtext(sx.text, track);
  }

  K.oeffneSongtext = function (track, ausloeser) {
    if (!sx.d || !track.lyrics) return;
    var album = track.album, pos = album.mitText.indexOf(track);
    songtextZeigen(album, pos);
    fensterOeffnen(sx.d, ausloeser);
  };

  function wechsle(r) {
    if (!sx.album) return;
    var ziel = sx.pos + r;
    if (ziel < 0 || ziel >= sx.album.mitText.length) return;
    songtextZeigen(sx.album, ziel);
    sx.text.focus({ preventScroll: true });
  }

  K.fensterStarten = function () {
    st.d = document.getElementById('streamen');
    if (st.d) {
      st.ueber = document.getElementById('streamen-ueber');
      st.liste = document.getElementById('streamen-liste');
      st.alle = document.getElementById('streamen-alle');
      K.aussen(st.alle);
      fensterVorbereiten(st.d);
    }
    sx.d = document.getElementById('songtext');
    if (sx.d) {
      sx.herkunft = document.getElementById('songtext-herkunft');
      sx.titel = document.getElementById('songtext-titel');
      sx.text = document.getElementById('songtext-text');
      sx.yt = K.aussen(document.getElementById('songtext-youtube'));
      sx.weiter = sx.d.querySelectorAll('[data-richtung]');
      fensterVorbereiten(sx.d);
      document.getElementById('songtext-streamen').addEventListener('click', function (e) {
        var t = sx.album && sx.album.mitText[sx.pos];
        if (t) K.oeffneStreamen(sx.album, t, e.currentTarget);
      });
      Array.prototype.forEach.call(sx.weiter, function (k) {
        k.addEventListener('click', function () { wechsle(Number(k.getAttribute('data-richtung'))); });
      });
      sx.d.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') wechsle(-1);
        else if (e.key === 'ArrowRight') wechsle(1);
      });
    }
  };

  /* ---------- Cover mit Ersatzkachel ---------- */

  K.cover = function (feld, url, titel) {
    feld.setAttribute('data-titel', titel);
    function kachel() { feld.classList.add('cover--fehlt'); var i = feld.querySelector('img'); if (i) i.remove(); }
    if (!url) { kachel(); return; }
    var img = document.createElement('img');
    img.alt = '';
    img.decoding = 'async';
    img.addEventListener('error', kachel);
    img.src = url;
    feld.appendChild(img);
  };

  /* Prüft, ob ein Bild geladen werden kann (für Cover in Buchstaben) */
  K.bildPruefen = function (url, ok, fehler) {
    if (!url) { fehler(); return; }
    var i = new Image();
    i.onload = ok; i.onerror = fehler; i.src = url;
  };
})();

/* =======================================================================
   Seite „Konzertplakat“: baut Tourdaten, Alben, Plakate und Laufbänder auf.
   ======================================================================= */
(function () {
  'use strict';
  var K = window.Kern;
  K.fensterStarten();
  var alben = K.daten();
  var albenFeld = document.getElementById('alben');
  var Z = window.ZUSATZ || {};

  /* ---------- Schrift auf Breite ziehen ---------- */

  function aufBreite(container, spans, max, einheitlich) {
    if (!spans.length) return;
    var stil = getComputedStyle(container);
    var breite = container.clientWidth - parseFloat(stil.paddingLeft) - parseFloat(stil.paddingRight);
    Array.prototype.forEach.call(spans, function (s) { s.style.fontSize = '100px'; });
    if (einheitlich) {
      var groesste = 0;
      Array.prototype.forEach.call(spans, function (s) { groesste = Math.max(groesste, s.scrollWidth); });
      var g = Math.min(max, breite / groesste * 100);
      Array.prototype.forEach.call(spans, function (s) { s.style.fontSize = g + 'px'; });
    } else {
      Array.prototype.forEach.call(spans, function (s) {
        s.style.fontSize = Math.min(max, breite / s.scrollWidth * 100) + 'px';
      });
    }
  }
  var anpassen = [];
  function allesAnpassen() { anpassen.forEach(function (f) { f(); }); }
  var name = document.getElementById('name');
  anpassen.push(function () {
    var spans = name.querySelectorAll('span');
    if (window.matchMedia('(min-width: 900px)').matches) {
      Array.prototype.forEach.call(spans, function (s) { s.style.fontSize = ''; });
      name.style.fontSize = '100px';
      var stil = getComputedStyle(name.parentNode);
      var breite = name.parentNode.clientWidth - parseFloat(stil.paddingLeft) - parseFloat(stil.paddingRight);
      name.style.fontSize = Math.min(220, breite / name.scrollWidth * 100) + 'px';
    } else {
      name.style.fontSize = '';
      aufBreite(name, spans, 260, true);
    }
  });

  /* ---------- Foto im Bereich „Über mich“ ---------- */

  var foto = document.getElementById('foto');
  if (foto) {
    var fotoBild = foto.querySelector('img');
    var fotoFehlt = function () {
      if (foto.getAttribute('data-ersatz') === 'hinweis') {
        foto.classList.add('foto--hinweis');
        if (fotoBild) fotoBild.remove();
      } else {
        foto.hidden = true;
        foto.closest('.ueber').classList.add('ueber--ohne-foto');
      }
    };
    if (!fotoBild || (fotoBild.complete && fotoBild.naturalWidth === 0)) fotoFehlt();
    else fotoBild.addEventListener('error', fotoFehlt);
  }

  /* ---------- Laufband ---------- */

  function laufband(feld, verschiebung) {
    var zeilen = (Z.laufband || []).map(function (c) { return K.finde(alben || [], c); }).filter(Boolean);
    if (!zeilen.length) { feld.hidden = true; return; }
    zeilen = zeilen.slice(verschiebung % zeilen.length).concat(zeilen.slice(0, verschiebung % zeilen.length));
    var inhalt = K.el('div', 'band__inhalt');
    for (var r = 0; r < 2; r++) {
      zeilen.forEach(function (z) {
        var s = K.el('span', null, z.zeilen.join(' '));
        s.setAttribute('data-album', z.album.schluessel);
        s.style.setProperty('--stern', 'var(--akzent)');
        inhalt.appendChild(s);
      });
    }
    inhalt.style.setProperty('--dauer', Math.max(24, zeilen.join('').length) + 's');
    feld.appendChild(inhalt);
  }

  if (!alben) {
    albenFeld.innerHTML = '';
    albenFeld.appendChild(K.el('p', 'rahmen hinweis', 'Die Musik konnte gerade nicht geladen werden. Bitte die Seite neu laden.'));
    allesAnpassen();
    return;
  }

  laufband(document.getElementById('band-oben'), 0);

  /* ---------- Tourdaten ---------- */

  var termine = document.getElementById('termine');
  alben.forEach(function (a) {
    var li = K.el('li', 'termin');
    li.setAttribute('data-album', a.schluessel);
    li.setAttribute('data-kleben', '');
    var link = K.el('a', 'rahmen');
    link.href = '#' + a.id;
    var datum = a.extra.erschienen ? a.extra.erschienen.replace(/^(\d\d\.\d\d\.)\d\d(\d\d)$/, '$1$2') : '';
    var t = K.el('time', null, datum);
    if (a.extra.erschienen) t.setAttribute('datetime', a.extra.erschienen.split('.').reverse().join('-'));
    link.appendChild(t);
    var mitte = K.el('div');
    mitte.appendChild(K.el('b', null, a.titel));
    mitte.appendChild(K.el('small', null, K.metaText(a)));
    link.appendChild(mitte);
    var bild = K.el('div', 'duo');
    K.cover(bild, a.cover, a.titel);
    link.appendChild(bild);
    link.setAttribute('aria-label', 'Album ' + a.titel + (datum ? ', erschienen am ' + a.extra.erschienen : ''));
    li.appendChild(link);
    termine.appendChild(li);
  });
  var heldKnopf = document.getElementById('held-streamen');
  heldKnopf.appendChild(K.symbol('welle'));
  heldKnopf.appendChild(document.createTextNode('Neuestes Album ' + alben[0].titel + ' streamen'));
  heldKnopf.hidden = false;
  heldKnopf.addEventListener('click', function () { K.oeffneStreamen(alben[0], null, heldKnopf); });

  /* ---------- Plakat-Zeilen ---------- */

  function plakatZeilen(zeilen) {
    var erg = [];
    zeilen.forEach(function (zeile) {
      var stuecke = [], aktuell = '';
      zeile.split(/\s+/).forEach(function (w) {
        if (!aktuell) aktuell = w;
        else if ((aktuell + ' ' + w).length <= 15) aktuell += ' ' + w;
        else { stuecke.push(aktuell); aktuell = w; }
      });
      if (aktuell) stuecke.push(aktuell);
      for (var i = 0; i < stuecke.length; i++) {
        if (stuecke[i].length < 6 && stuecke.length > 1) {
          if (i > 0 && (stuecke[i - 1] + ' ' + stuecke[i]).length <= 18) { stuecke[i - 1] += ' ' + stuecke[i]; stuecke.splice(i, 1); i--; }
          else if (i < stuecke.length - 1 && (stuecke[i] + ' ' + stuecke[i + 1]).length <= 18) { stuecke[i + 1] = stuecke[i] + ' ' + stuecke[i + 1]; stuecke.splice(i, 1); i--; }
        }
      }
      erg = erg.concat(stuecke);
    });
    return erg;
  }

  function bauePlakat(album) {
    var cfg = (Z.zitate || []).filter(function (c) { return String(c.album).toUpperCase() === album.schluessel; })[0];
    var z = K.finde(alben, cfg);
    if (!z) return null;
    var sek = K.el('section', 'plakat');
    sek.setAttribute('data-album', album.schluessel);
    sek.setAttribute('aria-label', 'Zeile aus „' + z.track.titel + '“');
    var innen = K.el('div', 'rahmen plakat__innen');
    var kopf = K.el('div', 'plakat__kopf');
    kopf.appendChild(K.el('p', null, '„' + z.track.titel + '“ aus dem Album ' + album.titel));
    var d = K.el('div', 'duo'); K.cover(d, album.cover, album.titel); kopf.appendChild(d);
    innen.appendChild(kopf);
    var text = K.el('blockquote', 'plakat__text');
    plakatZeilen(z.zeilen).forEach(function (t, i) {
      var s = K.el('span', null, t);
      s.style.setProperty('--i', i);
      s.setAttribute('data-kleben', '');
      text.appendChild(s);
    });
    innen.appendChild(text);
    var kn = K.el('div', 'plakat__knoepfe');
    var s = K.el('button', 'block block--akzent', 'Lied streamen'); s.type = 'button';
    s.addEventListener('click', function () { K.oeffneStreamen(album, z.track, s); });
    var t = K.el('button', 'block block--linie', 'Songtext'); t.type = 'button';
    t.addEventListener('click', function () { K.oeffneSongtext(z.track, t); });
    kn.appendChild(s); kn.appendChild(t);
    innen.appendChild(kn);
    sek.appendChild(innen);
    anpassen.push(function () { aufBreite(text, text.querySelectorAll('span'), 150, false); });
    return sek;
  }

  /* ---------- Alben ---------- */

  var alleKoepfe = [];

  function baueLied(track, i) {
    var li = K.el('li', 'lied');
    li.style.setProperty('--i', i % 8);
    li.setAttribute('data-kleben', '');
    var mehrId = track.album.id + '-lied-' + track.nr;
    var kopf = K.el('button', 'lied__kopf'); kopf.type = 'button';
    kopf.setAttribute('aria-expanded', 'false');
    kopf.setAttribute('aria-controls', mehrId);
    kopf.appendChild(K.el('span', 'lied__nr', K.zweistellig(track.nr)));
    var titel = K.el('span', 'lied__titel', track.titel);
    if (track.bonus) titel.appendChild(K.el('span', 'lied__bonus', 'Bonus'));
    kopf.appendChild(titel);
    var plus = K.el('span', 'lied__plus'); plus.appendChild(K.symbol('plus')); kopf.appendChild(plus);

    var mehr = K.el('div', 'lied__mehr'); mehr.id = mehrId; mehr.hidden = true;
    var anriss = track.lyrics ? K.anriss(track) : '';
    if (anriss) mehr.appendChild(K.el('p', 'lied__anriss', '„' + anriss + ' …“'));
    var kn = K.el('div', 'lied__knoepfe');
    var s = K.el('button', 'block block--akzent block--klein'); s.type = 'button';
    s.appendChild(K.symbol('welle')); s.appendChild(document.createTextNode('Streamen'));
    s.setAttribute('aria-label', '„' + track.titel + '“ streamen');
    s.addEventListener('click', function () { K.oeffneStreamen(track.album, track, s); });
    kn.appendChild(s);
    if (track.lyrics) {
      var t = K.el('button', 'block block--linie block--klein', 'Songtext'); t.type = 'button';
      t.setAttribute('aria-label', 'Songtext zu „' + track.titel + '“');
      t.addEventListener('click', function () { K.oeffneSongtext(track, t); });
      kn.appendChild(t);
    }
    if (track.youtube) {
      var y = K.aussen(K.el('a', 'block block--linie block--klein'));
      y.href = track.youtube;
      y.appendChild(K.symbol('play')); y.appendChild(document.createTextNode('YouTube'));
      y.setAttribute('aria-label', '„' + track.titel + '“ auf YouTube anhören (öffnet einen neuen Tab)');
      kn.appendChild(y);
    }
    mehr.appendChild(kn);
    kopf.addEventListener('click', function () {
      var auf = kopf.getAttribute('aria-expanded') !== 'true';
      alleKoepfe.forEach(function (o) { if (o.kopf !== kopf) { o.kopf.setAttribute('aria-expanded', 'false'); o.mehr.hidden = true; } });
      kopf.setAttribute('aria-expanded', String(auf));
      mehr.hidden = !auf;
    });
    alleKoepfe.push({ kopf: kopf, mehr: mehr });
    li.appendChild(kopf); li.appendChild(mehr);
    return li;
  }

  function baueAlbum(album, ai) {
    var frag = document.createDocumentFragment();
    var art = K.el('article', 'album');
    art.id = album.id;
    art.setAttribute('data-album', album.schluessel);
    art.setAttribute('aria-labelledby', album.id + '-titel');
    var raster = K.el('div', 'album__raster');

    var kopf = K.el('div', 'album__kopf');
    var cover = K.el('div', 'album__cover duo');
    K.cover(cover, album.cover, album.titel);
    kopf.appendChild(cover);
    var h = K.el('h3', 'album__titel', album.titel);
    h.id = album.id + '-titel';
    h.setAttribute('data-kleben', '');
    kopf.appendChild(h);
    raster.appendChild(kopf);

    var rechts = K.el('div', 'album__rechts');
    var leiste = K.el('div', 'rahmen album__leiste');
    var meta = K.metaText(album);
    if (album.extra.erschienen) meta += ', erschienen am ' + album.extra.erschienen;
    leiste.appendChild(K.el('p', 'album__meta', meta));
    var hoeren = K.el('div', 'hoeren');
    hoeren.appendChild(K.el('p', 'hoeren__label', 'Album hören auf'));
    var hk = K.el('div', 'hoeren__knoepfe');
    K.plattformen(album, null).slice(0, 2).forEach(function (p, i) {
      var a = K.aussen(K.el('a', 'block ' + (i === 0 ? 'block--akzent' : 'block--linie')));
      a.href = p.url;
      if (i === 0) a.appendChild(K.symbol('welle'));
      a.appendChild(document.createTextNode(p.name));
      a.setAttribute('aria-label', 'Album ' + album.titel + ' auf ' + p.name + ' hören (öffnet einen neuen Tab)');
      hk.appendChild(a);
    });
    var weitere = K.el('button', 'block block--linie', 'Weitere'); weitere.type = 'button';
    weitere.setAttribute('aria-label', 'Weitere Plattformen für das Album ' + album.titel);
    weitere.addEventListener('click', function () { K.oeffneStreamen(album, null, weitere); });
    hk.appendChild(weitere);
    hoeren.appendChild(hk);
    leiste.appendChild(hoeren);
    rechts.appendChild(leiste);

    var lieder = K.el('div', 'lieder');
    var ol = K.el('ol', 'rahmen');
    ol.setAttribute('aria-label', 'Lieder auf ' + album.titel);
    album.tracks.forEach(function (t, i) { ol.appendChild(baueLied(t, i)); });
    lieder.appendChild(ol);
    rechts.appendChild(lieder);
    raster.appendChild(rechts);
    art.appendChild(raster);
    frag.appendChild(art);

    var plakat = bauePlakat(album);
    if (plakat) frag.appendChild(plakat);
    var band = K.el('div', 'band band--akzent');
    band.setAttribute('data-album', album.schluessel);
    band.setAttribute('aria-hidden', 'true');
    laufband(band, ai * 2 + 1);
    frag.appendChild(band);
    return frag;
  }

  albenFeld.innerHTML = '';
  alben.forEach(function (a, i) { albenFeld.appendChild(baueAlbum(a, i)); });

  allesAnpassen();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(allesAnpassen);
  window.addEventListener('resize', allesAnpassen);

  /* ---------- Kleben beim Scrollen ---------- */

  if (!K.reduziert && 'IntersectionObserver' in window) {
    var hoehe = window.innerHeight;
    var io = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.remove('wartet');
        e.target.classList.add('klebt');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -6% 0px' });
    Array.prototype.forEach.call(document.querySelectorAll('[data-kleben]'), function (el) {
      if (el.getBoundingClientRect().top > hoehe) { el.classList.add('wartet'); io.observe(el); }
    });
  }

  if (location.hash && location.hash.indexOf('#album-') === 0) {
    var ziel = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (ziel) ziel.scrollIntoView();
  }
})();
