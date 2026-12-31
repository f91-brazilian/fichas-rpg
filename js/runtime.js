/* Mini-runtime: lê o modelo da página (<template id="tpl">) com {{ }}, <sc-for> e <sc-if>
   e o desenha com Preact a partir de renderVals() do componente. */
(function () {
  'use strict';
  var P = window.preact;
  var EVT = { onclick: 'onClick', onpointermove: 'onPointerMove', onpointerleave: 'onPointerLeave', onpointerdown: 'onPointerDown', onpointerup: 'onPointerUp', onpointercancel: 'onPointerCancel', onchange: 'onInput', oninput: 'onInput' };
  var HOLE = /\{\{([^}]*)\}\}/g;

  function expr(str) {
    str = str.trim();
    if (str === 'true') return { lit: true };
    if (str === 'false') return { lit: false };
    if (/^-?\d+(\.\d+)?$/.test(str)) return { lit: parseFloat(str) };
    return { path: str.split('.') };
  }
  function parts(s) {
    var out = [], last = 0, m;
    HOLE.lastIndex = 0;
    while ((m = HOLE.exec(s))) {
      if (m.index > last) out.push(s.slice(last, m.index));
      out.push(expr(m[1]));
      last = m.index + m[0].length;
    }
    if (last < s.length) out.push(s.slice(last));
    return out;
  }
  function compile(node) {
    if (node.nodeType === 3) {
      var t = node.nodeValue;
      if (!/\S/.test(t)) return t.indexOf('\n') >= 0 ? { s: ' ' } : { s: t };
      if (t.indexOf('{{') < 0) return { s: t };
      return { p: parts(t) };
    }
    if (node.nodeType !== 1) return null;
    var tag = node.localName, kids = [];
    var src = tag === 'template' ? node.content : node;
    for (var c = src.firstChild; c; c = c.nextSibling) { var k = compile(c); if (k) kids.push(k); }
    if (tag === 'sc-for') return { f: expr(node.getAttribute('list').replace(/[{}]/g, '')), as: node.getAttribute('as') || 'item', k: kids };
    if (tag === 'sc-if') return { i: expr(node.getAttribute('value').replace(/[{}]/g, '')), k: kids };
    var attrs = [];
    for (var a = 0; a < node.attributes.length; a++) {
      var at = node.attributes[a], name = at.name, val = at.value;
      if (name.indexOf('hint-') === 0) continue;
      name = EVT[name] || name;
      if (val.indexOf('{{') < 0) { attrs.push({ n: name, s: val }); continue; }
      var ps = parts(val);
      if (ps.length === 1 && typeof ps[0] !== 'string') attrs.push({ n: name, e: ps[0] });
      else attrs.push({ n: name, p: ps });
    }
    return { t: tag, a: attrs, k: kids };
  }
  function look(scope, e) {
    if (e.lit !== undefined) return e.lit;
    var v = scope[e.path[0]];
    for (var i = 1; i < e.path.length && v != null; i++) v = v[e.path[i]];
    return v;
  }
  function str(scope, ps) {
    var s = '';
    for (var i = 0; i < ps.length; i++) { var x = ps[i]; if (typeof x === 'string') s += x; else { var v = look(scope, x); s += v == null ? '' : v; } }
    return s;
  }
  function draw(n, scope, out) {
    if (n.s !== undefined) { out.push(n.s); return; }
    if (n.p) { out.push(str(scope, n.p)); return; }
    var i;
    if (n.f) {
      var list = look(scope, n.f) || [];
      for (i = 0; i < list.length; i++) {
        var s = Object.create(scope); s[n.as] = list[i]; s.$index = i;
        for (var j = 0; j < n.k.length; j++) draw(n.k[j], s, out);
      }
      return;
    }
    if (n.i) { if (look(scope, n.i)) for (i = 0; i < n.k.length; i++) draw(n.k[i], scope, out); return; }
    var props = {};
    for (i = 0; i < n.a.length; i++) {
      var a = n.a[i];
      props[a.n] = a.s !== undefined ? a.s : a.e ? look(scope, a.e) : str(scope, a.p);
    }
    var ch = [];
    for (i = 0; i < n.k.length; i++) draw(n.k[i], scope, ch);
    out.push(P.h(n.t, props, ch));
  }

  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) { window.addEventListener(ev, function () { window.__frpgGest = true; }, { capture: true, passive: true }); });
  var tpl = document.getElementById('tpl'), root = null;
  for (var c = tpl.content.firstChild; c; c = c.nextSibling) if (c.nodeType === 1) { root = compile(c); break; }

  class DCLogic extends P.Component {
    render() { var out = []; draw(root, this.renderVals(), out); return out[0]; }
  }
  window.DCLogic = DCLogic;
  window.mountSite = function (Comp) {
    var el = document.getElementById('app');
    el.textContent = '';
    P.render(P.h(Comp, {}), el);
  };
})();
