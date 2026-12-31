/* Fichas de RPG — cenas 3D (Three.js r149 + Cannon 0.6.2) */
(function () {
  'use strict';
  var T = window.THREE, C = window.CANNON;
  if (!T) return;
  var reduced = false;
  try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  function makeRenderer(canvas) {
    var r = new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    r.outputEncoding = T.sRGBEncoding;
    r.toneMapping = T.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.05;
    r.shadowMap.enabled = true;
    r.shadowMap.type = T.PCFSoftShadowMap;
    return r;
  }

  function watchSize(canvas, renderer, camera) {
    var fit = function () {
      var w = canvas.clientWidth || 300, h = canvas.clientHeight || 300;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    fit();
    var ro = null;
    try { ro = new ResizeObserver(fit); ro.observe(canvas); } catch (e) { window.addEventListener('resize', fit); }
    return function () { try { if (ro) ro.disconnect(); else window.removeEventListener('resize', fit); } catch (e) {} };
  }

  function watchVisible(el, cb) {
    var io = null;
    try {
      io = new IntersectionObserver(function (es) { cb(es[0].isIntersecting); }, { threshold: 0.01 });
      io.observe(el);
    } catch (e) { cb(true); }
    return function () { try { if (io) io.disconnect(); } catch (e) {} };
  }

  function particles(color, count, radius, height) {
    var g = new T.BufferGeometry(), p = new Float32Array(count * 3), sp = new Float32Array(count);
    for (var i = 0; i < count; i++) {
      var a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * radius;
      p[i * 3] = Math.cos(a) * r; p[i * 3 + 1] = Math.random() * height; p[i * 3 + 2] = Math.sin(a) * r;
      sp[i] = 0.15 + Math.random() * 0.5;
    }
    g.setAttribute('position', new T.BufferAttribute(p, 3));
    var m = new T.PointsMaterial({ color: color, size: 0.05, transparent: true, opacity: 0.8, depthWrite: false, blending: T.AdditiveBlending });
    var pts = new T.Points(g, m);
    pts.userData = { speed: sp, height: height };
    return pts;
  }
  function stepParticles(pts, dt) {
    var a = pts.geometry.attributes.position, sp = pts.userData.speed, h = pts.userData.height;
    for (var i = 0; i < sp.length; i++) {
      var y = a.array[i * 3 + 1] + sp[i] * dt;
      if (y > h) y = 0;
      a.array[i * 3 + 1] = y;
    }
    a.needsUpdate = true;
  }

  /* ---------------- dice geometry (all types) ---------------- */
  function fontReady(cb) { try { document.fonts.ready.then(cb); } catch (e) {} }
  var V3 = {
    sub: function (a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; },
    dot: function (a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; },
    cross: function (a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; },
    nrm: function (a) { var l = Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  };
  var SHAPES = {};
  function shapeData(type) {
    var key = type === 'd100' ? 'd10' : type;
    if (SHAPES[key]) return SHAPES[key];
    var P = (1 + Math.sqrt(5)) / 2, V = [], i, j, k, s1, s2, s3;
    if (key === 'd4') V = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]];
    else if (key === 'd6') { for (i = 0; i < 8; i++) V.push([i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1]); }
    else if (key === 'd8') V = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
    else if (key === 'd10') {
      var z0 = 0.105, c36 = Math.cos(Math.PI / 5), H = z0 * (1 + c36) / (1 - c36);
      V.push([0, -H, 0], [0, H, 0]);
      for (i = 0; i < 10; i++) { var an = i * Math.PI / 5; V.push([Math.cos(an), i % 2 ? z0 : -z0, Math.sin(an)]); }
    } else if (key === 'd12') {
      var q = 1 / P;
      for (s1 = -1; s1 <= 1; s1 += 2) for (s2 = -1; s2 <= 1; s2 += 2) {
        for (s3 = -1; s3 <= 1; s3 += 2) V.push([s1, s2, s3]);
        V.push([0, s1 * q, s2 * P], [s1 * q, s2 * P, 0], [s1 * P, 0, s2 * q]);
      }
    } else {
      for (s1 = -1; s1 <= 1; s1 += 2) for (s2 = -1; s2 <= 1; s2 += 2) V.push([0, s1, s2 * P], [s1, s2 * P, 0], [s1 * P, 0, s2]);
    }
    var R = 0; V.forEach(function (v) { R = Math.max(R, Math.sqrt(V3.dot(v, v))); });
    V = V.map(function (v) { return [v[0] / R, v[1] / R, v[2] / R]; });
    var faces = [], seen = {}, eps = 1e-6;
    for (i = 0; i < V.length; i++) for (j = i + 1; j < V.length; j++) for (k = j + 1; k < V.length; k++) {
      var n = V3.cross(V3.sub(V[j], V[i]), V3.sub(V[k], V[i]));
      if (V3.dot(n, n) < 1e-9) continue;
      n = V3.nrm(n);
      var d = V3.dot(n, V[i]), pos = 0, neg = 0, on = [];
      for (var m = 0; m < V.length; m++) { var t = V3.dot(n, V[m]) - d; if (t > eps) pos++; else if (t < -eps) neg++; else on.push(m); }
      if (pos && neg) continue;
      if (pos) n = [-n[0], -n[1], -n[2]];
      var id = on.join(',');
      if (seen[id]) continue;
      seen[id] = 1;
      var c = [0, 0, 0];
      on.forEach(function (mm) { c[0] += V[mm][0] / on.length; c[1] += V[mm][1] / on.length; c[2] += V[mm][2] / on.length; });
      var ax = V3.nrm(V3.sub(V[on[0]], c)), ay = V3.cross(n, ax);
      var idx = on.slice().sort(function (A, B) {
        var pa = V3.sub(V[A], c), pb = V3.sub(V[B], c);
        return Math.atan2(V3.dot(pa, ay), V3.dot(pa, ax)) - Math.atan2(V3.dot(pb, ay), V3.dot(pb, ax));
      });
      faces.push({ idx: idx, n: n, c: c, val: 0 });
    }
    var N = faces.length, base = key === 'd10' ? 0 : 1, top = key === 'd10' ? 9 : N, next = base;
    faces.forEach(function (f) {
      if (f.assigned) return;
      f.val = next; f.assigned = true;
      for (var z = 0; z < faces.length; z++) if (!faces[z].assigned && V3.dot(f.n, faces[z].n) < -0.999) { faces[z].val = top + base - next; faces[z].assigned = true; break; }
      next++;
    });
    var vvals = key === 'd4' ? [1, 2, 3, 4] : null;
    SHAPES[key] = { key: key, V: V, faces: faces, vvals: vvals };
    return SHAPES[key];
  }

  var PIPS = { 1: [[.5, .5]], 2: [[.27, .27], [.73, .73]], 3: [[.25, .25], [.5, .5], [.75, .75]], 4: [[.27, .27], [.73, .27], [.27, .73], [.73, .73]], 5: [[.27, .27], [.73, .27], [.5, .5], [.27, .73], [.73, .73]], 6: [[.28, .24], [.72, .24], [.28, .5], [.72, .5], [.28, .76], [.72, .76]] };
  var TEXCACHE = {};
  function labelFor(key, variant, v) {
    if (key === 'd10') {
      if (variant === 'tens') return v === 0 ? '00' : v + '0';
      return String(v) + ((v === 6 || v === 9) ? '.' : '');
    }
    return String(v) + ((v === 6 || v === 9) && key !== 'd4' && key !== 'd6' && key !== 'd8' ? '.' : '');
  }

  function buildDie(type, pal, variant, size) {
    var sd = shapeData(type), key = sd.key, V = sd.V, faces = sd.faces, N = faces.length;
    var cols = Math.ceil(Math.sqrt(N)), rows = Math.ceil(N / cols), cell = 256;
    var positions = [], uvs = [], drawList = [];
    faces.forEach(function (f, i) {
      var pts = f.idx.map(function (kk) { return V[kk]; }), c = f.c, n = f.n, up;
      if (key === 'd6') up = V3.nrm(V3.sub([(pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2, (pts[0][2] + pts[1][2]) / 2], c));
      else if (key === 'd10') { var tip = pts.reduce(function (a, p) { return Math.abs(p[1]) > Math.abs(a[1]) ? p : a; }, pts[0]); up = V3.nrm(V3.sub(tip, c)); }
      else { var far = pts[0], fd = 0; pts.forEach(function (p) { var dd = V3.dot(V3.sub(p, c), V3.sub(p, c)); if (dd > fd + 1e-9) { fd = dd; far = p; } }); up = V3.nrm(V3.sub(far, c)); }
      var vax = up, uax = V3.cross(vax, n);
      var p2 = pts.map(function (p) { var r = V3.sub(p, c); return [V3.dot(r, uax), V3.dot(r, vax)]; });
      var ext = 0; p2.forEach(function (q) { ext = Math.max(ext, Math.abs(q[0]), Math.abs(q[1])); });
      var sc = 0.44 / ext;
      var loc = p2.map(function (q) { return [0.5 + q[0] * sc, 0.5 + q[1] * sc]; });
      var col = i % cols, row = Math.floor(i / cols);
      var uvOf = function (l) { return [(col + l[0]) / cols, 1 - (row + 1 - l[1]) / rows]; };
      for (var t = 1; t < pts.length - 1; t++) {
        [0, t, t + 1].forEach(function (z) {
          positions.push(pts[z][0] * size, pts[z][1] * size, pts[z][2] * size);
          var u = uvOf(loc[z]); uvs.push(u[0], u[1]);
        });
      }
      drawList.push({ loc: loc, col: col, row: row, f: f, corners: f.idx });
    });
    var g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
    g.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
    g.computeVertexNormals();

    var tkey = key + '|' + (variant || '') + '|' + pal.face;
    var tex = TEXCACHE[tkey];
    if (!tex) {
      var cv = document.createElement('canvas'); cv.width = cols * cell; cv.height = rows * cell;
      tex = new T.CanvasTexture(cv); tex.encoding = T.sRGBEncoding; tex.anisotropy = 4;
      var draw = function () {
        var x = cv.getContext('2d');
        x.fillStyle = pal.face; x.fillRect(0, 0, cv.width, cv.height);
        drawList.forEach(function (it) {
          var P2 = it.loc.map(function (l) { return [it.col * cell + l[0] * cell, it.row * cell + (1 - l[1]) * cell]; });
          x.beginPath(); P2.forEach(function (p, z) { if (z) x.lineTo(p[0], p[1]); else x.moveTo(p[0], p[1]); }); x.closePath();
          x.fillStyle = pal.face; x.fill(); x.lineWidth = 7; x.strokeStyle = pal.edge; x.stroke();
          var cx = 0, cy = 0; P2.forEach(function (p) { cx += p[0] / P2.length; cy += p[1] / P2.length; });
          var rin = 1e9;
          for (var z = 0; z < P2.length; z++) {
            var A = P2[z], B = P2[(z + 1) % P2.length], ex = B[0] - A[0], ey = B[1] - A[1];
            rin = Math.min(rin, Math.abs((A[0] - cx) * ey - (A[1] - cy) * ex) / Math.sqrt(ex * ex + ey * ey));
          }
          x.fillStyle = pal.ink; x.textAlign = 'center'; x.textBaseline = 'middle';
          if (key === 'd6') {
            var minX = Math.min.apply(null, P2.map(function (p) { return p[0]; })), minY = Math.min.apply(null, P2.map(function (p) { return p[1]; }));
            var w = Math.max.apply(null, P2.map(function (p) { return p[0]; })) - minX;
            (PIPS[it.f.val] || []).forEach(function (pp) { x.beginPath(); x.arc(minX + pp[0] * w, minY + pp[1] * w, w * 0.085, 0, Math.PI * 2); x.fill(); });
          } else if (key === 'd4') {
            P2.forEach(function (p, z) {
              var vi = it.corners[z], s = String(sd.vvals[vi]);
              var px = cx + (p[0] - cx) * 0.56, py = cy + (p[1] - cy) * 0.56;
              x.save(); x.translate(px, py); x.rotate(Math.atan2(p[0] - cx, -(p[1] - cy)));
              x.font = '900 ' + Math.round(rin * 0.9) + 'px Cinzel, Georgia, serif'; x.fillText(s, 0, 0); x.restore();
            });
          } else {
            var s = labelFor(key, variant, it.f.val);
            var fsz = rin * (key === 'd10' ? 1.25 : 1.45) * (s.length > 2 ? 0.72 : s.length > 1 ? 0.85 : 1);
            var oy = key === 'd10' ? -rin * 0.15 : 0;
            x.font = '900 ' + Math.round(fsz) + 'px Cinzel, Georgia, serif'; x.fillText(s, cx, cy + oy);
          }
        });
        tex.needsUpdate = true;
      };
      draw(); fontReady(draw);
      TEXCACHE[tkey] = tex;
    }
    var mesh = new T.Mesh(g, new T.MeshStandardMaterial({ map: tex, metalness: pal.metal || 0.3, roughness: 0.38, flatShading: true }));
    mesh.castShadow = true;
    var shape = null;
    if (C) shape = new C.ConvexPolyhedron(V.map(function (v) { return new C.Vec3(v[0] * size, v[1] * size, v[2] * size); }), faces.map(function (f) { return f.idx.slice(); }));
    return { mesh: mesh, shape: shape, sd: sd, type: type, variant: variant };
  }

  function readDie(d) {
    var q = d.mesh.quaternion, sd = d.sd, best = -9, val = 0;
    if (sd.key === 'd4') {
      sd.V.forEach(function (v, i) { var y = new T.Vector3(v[0], v[1], v[2]).applyQuaternion(q).y; if (y > best) { best = y; val = sd.vvals[i]; } });
      return val;
    }
    sd.faces.forEach(function (f) { var y = new T.Vector3(f.n[0], f.n[1], f.n[2]).applyQuaternion(q).y; if (y > best) { best = y; val = f.val; } });
    return val;
  }

  var DPAL = [
    { face: '#d9a43a', edge: '#fff1c7', ink: '#2a1b05', metal: 0.45 },
    { face: '#9e1b2c', edge: '#ffb3bd', ink: '#fff0f2' },
    { face: '#1f6b60', edge: '#a9f0e4', ink: '#eafffb' },
    { face: '#2f2840', edge: '#c9a8ff', ink: '#efe8fb' },
    { face: '#e9e0cc', edge: '#7b6f58', ink: '#2c2416', metal: 0.1 },
    { face: '#9fd6ef', edge: '#ffffff', ink: '#0b2a38', metal: 0.15 }
  ];
  var DSIZE = { d4: 1.0, d6: 0.82, d8: 0.86, d10: 0.8, d100: 0.8, d12: 0.86, d20: 0.86 };

  /* ---------------- dice tray scene ---------------- */
  function dice(canvas, opts) {
    opts = opts || {};
    var renderer = makeRenderer(canvas);
    var scene = new T.Scene();
    var camera = new T.PerspectiveCamera(40, 1, 0.1, 100);
    var yaw = 0, yawT = 0, camR = 7.6, camH = 10.6;
    var placeCam = function () { camera.position.set(Math.sin(yaw) * camR, camH, Math.cos(yaw) * camR); camera.lookAt(0, 0, 0.2); };
    placeCam();
    var unsize = watchSize(canvas, renderer, camera);

    scene.add(new T.AmbientLight(0x6b5a8a, 0.4));
    var key = new T.DirectionalLight(0xffe2b0, 1.05);
    key.position.set(-4, 9, 5); key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    var sc = key.shadow.camera; sc.left = -6; sc.right = 6; sc.top = 6; sc.bottom = -6; sc.near = 1; sc.far = 30;
    scene.add(key);
    var rim = new T.PointLight(0xa070ff, 1.2, 20); rim.position.set(5, 4, -4); scene.add(rim);
    var warm = new T.PointLight(0xe0485e, 0.8, 14); warm.position.set(-5, 2, -3); scene.add(warm);

    var W = 7.2, D = 5.4;
    var felt = new T.Mesh(new T.BoxGeometry(W, 0.2, D), new T.MeshStandardMaterial({ color: 0x140d1e, roughness: 0.95 }));
    felt.position.y = -0.1; felt.receiveShadow = true; scene.add(felt);
    var wood = new T.MeshStandardMaterial({ color: 0x3a2414, roughness: 0.6, metalness: 0.1 });
    var gold = new T.MeshStandardMaterial({ color: 0xd9a43a, roughness: 0.3, metalness: 0.85 });
    [[0, D / 2 + 0.2, W + 0.8, 0.4], [0, -D / 2 - 0.2, W + 0.8, 0.4], [W / 2 + 0.2, 0, 0.4, D], [-W / 2 - 0.2, 0, 0.4, D]].forEach(function (b) {
      var m = new T.Mesh(new T.BoxGeometry(b[2], 0.6, b[3]), wood);
      m.position.set(b[0], 0.1, b[1]); m.castShadow = true; m.receiveShadow = true; scene.add(m);
      var e = new T.Mesh(new T.BoxGeometry(b[2] + 0.02, 0.05, b[3] + 0.02), gold);
      e.position.set(b[0], 0.42, b[1]); scene.add(e);
    });
    var glowRing = new T.Mesh(new T.RingGeometry(1.4, 1.48, 64), new T.MeshBasicMaterial({ color: 0xe8b64c, transparent: true, opacity: 0.25, side: T.DoubleSide }));
    glowRing.rotation.x = -Math.PI / 2; glowRing.position.y = 0.005; scene.add(glowRing);
    var dust = particles(0xf0a640, 140, 4, 4); scene.add(dust);

    var world = null, mat = null;
    if (C) {
      world = new C.World();
      world.gravity.set(0, -30, 0);
      world.broadphase = new C.NaiveBroadphase();
      world.solver.iterations = 12;
      world.allowSleep = true;
      mat = new C.Material('m');
      world.addContactMaterial(new C.ContactMaterial(mat, mat, { friction: 0.28, restitution: 0.38 }));
      var plane = function (pos, axis, ang) {
        var b = new C.Body({ mass: 0, material: mat }); b.addShape(new C.Plane());
        b.position.set(pos[0], pos[1], pos[2]); b.quaternion.setFromAxisAngle(new C.Vec3(axis[0], axis[1], axis[2]), ang);
        world.addBody(b);
      };
      plane([0, 0, 0], [1, 0, 0], -Math.PI / 2);
      plane([-W / 2, 0, 0], [0, 1, 0], Math.PI / 2);
      plane([W / 2, 0, 0], [0, 1, 0], -Math.PI / 2);
      plane([0, 0, -D / 2], [0, 1, 0], 0);
      plane([0, 0, D / 2], [0, 1, 0], Math.PI);
    }

    var lastImpact = 0, active = [], groups = [], sig = '';
    function onCollide(e) {
      var now = performance.now();
      if (now - lastImpact < 40) return;
      var v = 0;
      try { v = Math.abs(e.contact.getImpactVelocityAlongNormal()); } catch (x) { v = 3; }
      if (v < 1.2) return;
      lastImpact = now;
      if (opts.onImpact) opts.onImpact(Math.min(1, v / 14));
    }
    function clearDice() {
      active.forEach(function (d) {
        scene.remove(d.mesh); d.mesh.geometry.dispose(); d.mesh.material.dispose();
        if (world && d.body) world.remove ? world.remove(d.body) : world.removeBody(d.body);
      });
      active = []; groups = [];
    }
    function buildSet(pool) {
      clearDice();
      var palI = 0;
      pool.forEach(function (type) {
        var g = { type: type, dice: [] };
        var parts = type === 'd100' ? ['tens', 'units'] : [null];
        parts.forEach(function (variant) {
          var pal = DPAL[palI % DPAL.length];
          var d = buildDie(type, pal, variant, DSIZE[type] || 0.85);
          scene.add(d.mesh);
          if (world) {
            d.body = new C.Body({ mass: 1, material: mat });
            d.body.addShape(d.shape);
            d.body.linearDamping = 0.08; d.body.angularDamping = 0.12;
            d.body.sleepSpeedLimit = 0.15; d.body.sleepTimeLimit = 0.4;
            d.body.addEventListener('collide', onCollide);
            world.addBody(d.body);
          }
          active.push(d); g.dice.push(d);
        });
        palI++;
        groups.push(g);
      });
    }

    var rolling = false, settleFrames = 0, rollT = 0;
    function throwDice(poolArg) {
      if (!world) return;
      var pool = poolArg || (opts.getPool ? opts.getPool() : ['d20']);
      if (!pool || !pool.length) return;
      var s2 = pool.join(',');
      if (s2 !== sig || !active.length) { buildSet(pool); sig = s2; }
      rolling = true; settleFrames = 0; rollT = performance.now();
      if (opts.onStart) opts.onStart();
      var n = active.length;
      active.forEach(function (d, i) {
        var b = d.body, row = i % 4, layer = Math.floor(i / 4);
        b.wakeUp();
        b.position.set(-2.9 + Math.random() * 0.5 + layer * 0.9, 1.6 + layer * 1.1 + Math.random() * 0.6, -1.8 + row * 1.2 + Math.random() * 0.3);
        b.velocity.set(6 + Math.random() * 5, -2 + Math.random() * 2, (Math.random() - 0.5) * 4);
        b.angularVelocity.set((Math.random() - 0.5) * 30, (Math.random() - 0.5) * 30, (Math.random() - 0.5) * 30);
        var q = new C.Quaternion(); q.setFromEuler(Math.random() * 6, Math.random() * 6, Math.random() * 6); b.quaternion.copy(q);
      });
    }

    var down = null;
    function pd(e) { down = { x: e.clientX, y: e.clientY, yaw: yawT, t: Date.now(), type: e.pointerType }; }
    function pm(e) { if (!down || down.type === 'touch') return; yawT = Math.max(-0.7, Math.min(0.7, down.yaw - (e.clientX - down.x) * 0.006)); }
    function pu(e) {
      if (!down) return;
      var moved = Math.abs(e.clientX - down.x) + Math.abs(e.clientY - down.y);
      if (moved < 8 && Date.now() - down.t < 600) throwDice();
      down = null;
    }
    canvas.addEventListener('pointerdown', pd);
    window.addEventListener('pointermove', pm);
    window.addEventListener('pointerup', pu);

    var visible = true, raf = 0, last = performance.now(), t0 = last, firstThrow = false;
    var unvis = watchVisible(canvas, function (v) {
      visible = v;
      if (v && !firstThrow) { firstThrow = true; setTimeout(function () { throwDice(); }, 500); }
      if (v && !raf) loop();
    });
    function loop() {
      if (!visible) { raf = 0; return; }
      raf = requestAnimationFrame(loop);
      var now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (world && active.length) {
        world.step(1 / 60, dt, 4);
        active.forEach(function (d) { d.mesh.position.copy(d.body.position); d.mesh.quaternion.copy(d.body.quaternion); });
        if (rolling) {
          var still = active.every(function (d) { return d.body.sleepState === C.Body.SLEEPING || (d.body.velocity.norm() < 0.25 && d.body.angularVelocity.norm() < 0.4); });
          settleFrames = still ? settleFrames + 1 : 0;
          if (settleFrames > 15 || now - rollT > 7000) {
            rolling = false;
            var out = groups.map(function (g) {
              if (g.type === 'd100') {
                var tens = readDie(g.dice[0]), units = readDie(g.dice[1]), v = tens * 10 + units;
                return { die: 'd100', v: v === 0 ? 100 : v };
              }
              var r = readDie(g.dice[0]);
              if (g.type === 'd10' && r === 0) r = 10;
              return { die: g.type, v: r };
            });
            if (opts.onResult) opts.onResult(out);
          }
        }
      }
      yaw += (yawT - yaw) * 0.08;
      if (!down && !reduced) yawT *= 0.995;
      placeCam();
      var tt = (now - t0) / 1000;
      glowRing.material.opacity = 0.18 + Math.sin(tt * 2) * 0.08;
      stepParticles(dust, dt);
      renderer.render(scene, camera);
    }

    return {
      throwDice: throwDice,
      destroy: function () {
        visible = false; cancelAnimationFrame(raf); unsize(); unvis();
        canvas.removeEventListener('pointerdown', pd);
        window.removeEventListener('pointermove', pm);
        window.removeEventListener('pointerup', pu);
        try { renderer.dispose(); } catch (e) {}
      }
    };
  }

  /* ---------------- portal (3 artefatos) ---------------- */
  function shieldModel() {
    var g = new T.Group();
    var goldM = new T.MeshStandardMaterial({ color: 0xc99a3a, metalness: 0.85, roughness: 0.28 });
    var redM = new T.MeshStandardMaterial({ color: 0x5a1712, metalness: 0.2, roughness: 0.6 });
    var steel = new T.MeshStandardMaterial({ color: 0xd8dde6, metalness: 0.95, roughness: 0.18 });
    var leather = new T.MeshStandardMaterial({ color: 0x4a2a16, roughness: 0.8 });
    function heater(sx) {
      var s = new T.Shape();
      s.moveTo(-0.85 * sx, 1.0 * sx); s.lineTo(0.85 * sx, 1.0 * sx); s.lineTo(0.85 * sx, 0.15 * sx);
      s.quadraticCurveTo(0.8 * sx, -0.6 * sx, 0, -1.15 * sx); s.quadraticCurveTo(-0.8 * sx, -0.6 * sx, -0.85 * sx, 0.15 * sx); s.closePath();
      return s;
    }
    var sh = new T.Mesh(new T.ExtrudeGeometry(heater(1), { depth: 0.16, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 3, curveSegments: 24 }), goldM);
    sh.position.z = -0.08; sh.castShadow = true; g.add(sh);
    var inner = new T.Mesh(new T.ExtrudeGeometry(heater(0.8), { depth: 0.05, bevelEnabled: false, curveSegments: 24 }), redM);
    inner.position.z = 0.15; g.add(inner);
    var boss = new T.Mesh(new T.IcosahedronGeometry(0.26, 0), goldM);
    boss.position.set(0, 0.05, 0.27); boss.scale.z = 0.6; g.add(boss);
    function sword(rot) {
      var sg = new T.Group();
      var bs = new T.Shape(); bs.moveTo(-0.07, -0.2); bs.lineTo(0.07, -0.2); bs.lineTo(0.07, 2.0); bs.lineTo(0, 2.3); bs.lineTo(-0.07, 2.0); bs.closePath();
      var blade = new T.Mesh(new T.ExtrudeGeometry(bs, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 1 }), steel);
      blade.castShadow = true; sg.add(blade);
      var guard = new T.Mesh(new T.BoxGeometry(0.75, 0.1, 0.12), goldM); guard.position.y = -0.22; sg.add(guard);
      var grip = new T.Mesh(new T.CylinderGeometry(0.05, 0.05, 0.45, 10), leather); grip.position.y = -0.5; sg.add(grip);
      var pom = new T.Mesh(new T.SphereGeometry(0.09, 12, 10), goldM); pom.position.y = -0.76; sg.add(pom);
      sg.position.set(0, -0.15, -0.25); sg.rotation.z = rot;
      return sg;
    }
    g.add(sword(0.72)); g.add(sword(-0.72));
    g.position.y = 1.55;
    return g;
  }

  function castleModel() {
    var g = new T.Group();
    var stone = new T.MeshStandardMaterial({ color: 0x2a2531, roughness: 0.92 });
    var roof = new T.MeshStandardMaterial({ color: 0x1b1522, roughness: 0.7, metalness: 0.1 });
    var win = new T.MeshStandardMaterial({ color: 0xff2a44, emissive: 0xff2a44, emissiveIntensity: 1.1 });
    function add(geo, m, x, y, z) { var o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; g.add(o); return o; }
    add(new T.BoxGeometry(2.1, 0.8, 1.5), stone, 0, 0.4, 0);
    for (var i = -4; i <= 4; i++) {
      add(new T.BoxGeometry(0.16, 0.16, 0.16), stone, i * 0.24, 0.88, 0.7);
      add(new T.BoxGeometry(0.16, 0.16, 0.16), stone, i * 0.24, 0.88, -0.7);
    }
    [[-1.05, -0.75], [1.05, -0.75], [-1.05, 0.75], [1.05, 0.75]].forEach(function (p) {
      add(new T.CylinderGeometry(0.26, 0.29, 1.35, 16), stone, p[0], 0.68, p[1]);
      add(new T.ConeGeometry(0.34, 0.65, 16), roof, p[0], 1.68, p[1]);
    });
    add(new T.BoxGeometry(0.9, 1.5, 0.8), stone, 0, 1.05, -0.1);
    add(new T.CylinderGeometry(0.3, 0.32, 1.3, 16), stone, 0, 2.3, -0.1);
    add(new T.ConeGeometry(0.4, 0.95, 16), roof, 0, 3.42, -0.1);
    [[0, 2.45, 0.21], [-0.2, 1.3, 0.31], [0.2, 1.3, 0.31], [-1.05, 0.95, 1.03], [1.05, 0.95, 1.03], [0, 0.35, 0.76]].forEach(function (p, i) {
      var w = new T.Mesh(new T.PlaneGeometry(i === 5 ? 0.3 : 0.1, i === 5 ? 0.45 : 0.18), i === 5 ? new T.MeshStandardMaterial({ color: 0x120a10, roughness: 1 }) : win);
      w.position.set(p[0], p[1], p[2]); g.add(w);
    });
    var glow = new T.PointLight(0xff2a44, 1.2, 4); glow.position.set(0, 1.4, 1.2); g.add(glow);
    g.position.y = 0.3;
    return g;
  }

  function idolModel() {
    var g = new T.Group();
    var stone = new T.MeshStandardMaterial({ color: 0x2c5e55, roughness: 0.75, metalness: 0.15 });
    var dark = new T.MeshStandardMaterial({ color: 0x163a34, roughness: 0.8, side: T.DoubleSide });
    var eye = new T.MeshStandardMaterial({ color: 0xa9f0e4, emissive: 0x5fd3bf, emissiveIntensity: 2.5 });
    var body = new T.Mesh(new T.CylinderGeometry(0.42, 0.7, 1.4, 20), stone); body.position.y = 0.95; body.castShadow = true; g.add(body);
    var head = new T.Mesh(new T.SphereGeometry(0.56, 24, 18), stone); head.position.y = 2.05; head.scale.set(1, 1.18, 1); head.castShadow = true; g.add(head);
    [-0.2, 0.2].forEach(function (x) { var e = new T.Mesh(new T.SphereGeometry(0.07, 10, 8), eye); e.position.set(x, 2.15, 0.5); g.add(e); });
    var tent = new T.Group();
    for (var i = 0; i < 6; i++) {
      var x0 = (i - 2.5) * 0.13, side = (i - 2.5) * 0.06;
      var curve = new T.CatmullRomCurve3([
        new T.Vector3(x0, 1.9, 0.42), new T.Vector3(x0 + side, 1.6, 0.6), new T.Vector3(x0 - side * 0.5, 1.3, 0.62),
        new T.Vector3(x0 + side * 1.4, 1.0, 0.55), new T.Vector3(x0 + side * 2, 0.75, 0.68)
      ]);
      var t = new T.Mesh(new T.TubeGeometry(curve, 28, 0.055 - i % 2 * 0.01, 8, false), stone); t.castShadow = true; tent.add(t);
    }
    g.add(tent);
    g.userData.tent = tent;
    function wing(dir) {
      var s = new T.Shape();
      s.moveTo(0, 0); s.lineTo(1.3, 0.9); s.quadraticCurveTo(1.2, 0.4, 1.4, 0.15); s.quadraticCurveTo(1.05, 0.2, 1.0, -0.15);
      s.quadraticCurveTo(0.75, 0.0, 0.62, -0.35); s.quadraticCurveTo(0.4, -0.1, 0.0, -0.4); s.closePath();
      var m = new T.Mesh(new T.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false, curveSegments: 12 }), dark);
      m.scale.x = dir; m.position.set(dir * 0.25, 1.55, -0.35); m.rotation.y = dir * 0.35; m.castShadow = true;
      return m;
    }
    var wl = wing(-1), wr = wing(1); g.add(wl); g.add(wr);
    g.userData.wings = [wl, wr];
    g.position.y = 0.25;
    return g;
  }

  function portal(canvas, opts) {
    opts = opts || {};
    var renderer = makeRenderer(canvas);
    var scene = new T.Scene();
    var themes = [
      { bg: 0x120c05, fog: 0x1a1006, light: 0xffc46b, ring: 0xe8b64c, dust: 0xf0a640 },
      { bg: 0x10050a, fog: 0x1c070d, light: 0xff4a62, ring: 0xe0485e, dust: 0xff6b7f },
      { bg: 0x040c0b, fog: 0x06171a, light: 0x5fd3bf, ring: 0x5fd3bf, dust: 0x8ff0de }
    ];
    scene.fog = new T.Fog(themes[0].fog, 9, 20);
    var camera = new T.PerspectiveCamera(38, 1, 0.1, 100);
    var R = 3.4;
    camera.position.set(0, 2.9, R + 7.4); camera.lookAt(0, 1.35, R - 0.8);
    var unsize = watchSize(canvas, renderer, camera);

    var amb = new T.AmbientLight(0x8a7aa8, 0.35); scene.add(amb);
    var spot = new T.SpotLight(themes[0].light, 1.5, 22, 0.5, 0.6, 1.2);
    spot.position.set(0, 7, R + 2.5); spot.target.position.set(0, 1, R); spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024);
    scene.add(spot); scene.add(spot.target);
    var fill = new T.PointLight(0x7a5cff, 0.8, 18); fill.position.set(-4, 3, R + 3); scene.add(fill);

    var floor = new T.Mesh(new T.CircleGeometry(12, 64), new T.MeshStandardMaterial({ color: 0x0d0a12, roughness: 0.95 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

    var carousel = new T.Group(); scene.add(carousel);
    var builders = [shieldModel, castleModel, idolModel], models = [], rings = [];
    builders.forEach(function (b, i) {
      var a = i * Math.PI * 2 / 3, holder = new T.Group();
      holder.position.set(Math.sin(a) * R, 0, Math.cos(a) * R); holder.rotation.y = a;
      var ped = new T.Mesh(new T.CylinderGeometry(1.05, 1.2, 0.32, 40), new T.MeshStandardMaterial({ color: 0x241c2e, roughness: 0.8 }));
      ped.position.y = 0.16; ped.receiveShadow = true; ped.castShadow = true; holder.add(ped);
      var ring = new T.Mesh(new T.TorusGeometry(1.1, 0.03, 8, 64), new T.MeshStandardMaterial({ color: themes[i].ring, emissive: themes[i].ring, emissiveIntensity: 1.6 }));
      ring.rotation.x = Math.PI / 2; ring.position.y = 0.33; holder.add(ring); rings.push(ring);
      var m = b(); m.userData.index = i; holder.add(m); models.push(m);
      m.traverse(function (o) { o.userData.index = i; });
      carousel.add(holder);
    });
    var dust = particles(themes[0].dust, 260, 7, 6); scene.add(dust);

    var sel = 0, carAng = 0, spinVel = 0, spins = [0, 0, 0];
    var bgC = new T.Color(themes[0].bg), fogC = new T.Color(themes[0].fog), litC = new T.Color(themes[0].light), dustC = new T.Color(themes[0].dust);
    function select(i, silent) {
      sel = ((i % 3) + 3) % 3;
      if (!silent && opts.onSelect) opts.onSelect(sel);
    }

    var down = null, ray = new T.Raycaster(), ndc = new T.Vector2();
    function pd(e) { down = { x: e.clientX, y: e.clientY, last: e.clientX, t: Date.now() }; }
    function pm(e) {
      if (!down) return;
      var dx = e.clientX - down.last; down.last = e.clientX;
      spinVel = dx * 0.012; spins[sel] += dx * 0.012;
    }
    function pu(e) {
      if (!down) return;
      var moved = Math.abs(e.clientX - down.x) + Math.abs(e.clientY - down.y);
      if (moved < 8) {
        var r = canvas.getBoundingClientRect();
        ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(ndc, camera);
        var hit = ray.intersectObjects(models, true)[0];
        if (hit && hit.object.userData.index !== undefined && hit.object.userData.index !== sel) select(hit.object.userData.index);
      }
      down = null;
    }
    canvas.addEventListener('pointerdown', pd);
    window.addEventListener('pointermove', pm);
    window.addEventListener('pointerup', pu);

    var visible = true, raf = 0, last = performance.now(), t0 = last;
    var unvis = watchVisible(canvas, function (v) { visible = v; if (v && !raf) loop(); });
    function loop() {
      if (!visible) { raf = 0; return; }
      raf = requestAnimationFrame(loop);
      var now = performance.now(), dt = Math.min(0.05, (now - last) / 1000), tt = (now - t0) / 1000; last = now;
      var target = -sel * Math.PI * 2 / 3, diff = target - carAng;
      diff = Math.atan2(Math.sin(diff), Math.cos(diff));
      carAng += diff * Math.min(1, dt * 4);
      carousel.rotation.y = carAng;
      models.forEach(function (m, i) {
        if (!down && i === sel) { spinVel *= 0.94; spins[i] += spinVel + (reduced ? 0 : dt * 0.35); }
        else if (i !== sel) spins[i] += reduced ? 0 : dt * 0.15;
        m.rotation.y = spins[i];
        m.position.y = m.position.y + ((i === 0 ? 1.55 : i === 1 ? 0.3 : 0.25) + Math.sin(tt * 1.4 + i) * 0.06 - m.position.y) * 0.2;
        rings[i].material.emissiveIntensity = i === sel ? 1.6 + Math.sin(tt * 3) * 0.5 : 0.5;
      });
      var idol = models[2];
      if (idol.userData.tent) idol.userData.tent.rotation.x = Math.sin(tt * 1.6) * 0.06;
      if (idol.userData.wings) { idol.userData.wings[0].rotation.y = -0.35 - Math.sin(tt * 1.2) * 0.12; idol.userData.wings[1].rotation.y = 0.35 + Math.sin(tt * 1.2) * 0.12; }
      var th = themes[sel], k = Math.min(1, dt * 2.5);
      bgC.lerp(new T.Color(th.bg), k); fogC.lerp(new T.Color(th.fog), k); litC.lerp(new T.Color(th.light), k); dustC.lerp(new T.Color(th.dust), k);
      scene.fog.color.copy(fogC); renderer.setClearColor(bgC, 1); spot.color.copy(litC); dust.material.color.copy(dustC);
      stepParticles(dust, dt);
      renderer.render(scene, camera);
    }

    return {
      select: function (i) { select(i, true); },
      next: function () { select(sel + 1, true); return sel; },
      prev: function () { select(sel - 1, true); return sel; },
      destroy: function () {
        visible = false; cancelAnimationFrame(raf); unsize(); unvis();
        canvas.removeEventListener('pointerdown', pd);
        window.removeEventListener('pointermove', pm);
        window.removeEventListener('pointerup', pu);
        try { renderer.dispose(); } catch (e) {}
      }
    };
  }

  window.FRPG3D = { dice: dice, portal: portal };
})();
