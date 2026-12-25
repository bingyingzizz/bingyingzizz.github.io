/* ==========================================================================
   首页大标题的立体玻璃字。经典脚本，零依赖，只在首页加载；由 home.js 在画好星空之后调用。
   --------------------------------------------------------------------------
   真的是一块有厚度的字：把标题的字形变成距离场，沿纵深拉出 thickness，前后都倒圆角，
   每个像素往里追一条光线 ——
     入射面按菲涅耳反射周围的光；折射进去之后在玻璃里走一段，遇到背面再折射出来（或在里面全反射一次），
     红绿蓝折射率略有不同，边上才有细细的色散；走得越长颜色越深，侧壁因此比正面深；
     玻璃里悬着和星图证明骨架同一块晶面贴图，透出去看到的是后面**真的那片星空**。
   字形、排版都不归它管：标题仍是普通文字（可选中、可朗读、能被检索），画面盖在同一个位置。

   开销：不是常驻特效。画一帧就停；
     · 手机：画完转成一张图片，随即释放显卡上下文，之后滚动与普通图片一样；
     · 电脑：指针在首屏移动时才重画（视角跟着偏一点点，侧壁跟着动），停下就停；
     · 软件渲染或没有 WebGL2：只画一帧，或退回 home.css 里的晶体贴图字。

   MGGlass.mount({ ttl, sky, tile, dawn, touch, still }) → { resize(), sweep(), stop() } | null
   ========================================================================== */
(function (win) {
  'use strict';
  var doc = win.document;

  var VERT = '#version 300 es\nin vec2 a;out vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
  var FRAG = `#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 v; out vec4 o;
uniform sampler2D uS, uK, uF;
uniform vec2 uR, uV, uLit;
uniform vec4 uKr;
uniform float uT, uB, uPx, uEm, uFlash;
uniform vec3 uDawn;

float sd(vec2 p) { return texture(uS, p / uR).r; }
/* 前后都倒圆角的直拉体；y 向下，z 朝人，正面在 z=0，背面在 z=-uT */
float body(vec3 p) {
  vec2 q = vec2(sd(p.xy) + uB, abs(p.z + uT * .5) - uT * .5 + uB);
  return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - uB;
}
vec3 normal(vec3 p) {
  float e = uEm * .016 + .6, d = sd(p.xy);
  vec2 g = vec2(sd(p.xy + vec2(e, 0.)) - sd(p.xy - vec2(e, 0.)), sd(p.xy + vec2(0., e)) - sd(p.xy - vec2(0., e))) / (2. * e);
  g /= max(length(g), .55);                          // 笔画正中是脊线：让法线平滑地转回正面
  vec2 m = max(vec2(d + uB, abs(p.z + uT * .5) - uT * .5 + uB), 0.);
  if (m.x + m.y < 1e-3) m = vec2(0., 1.);
  return normalize(vec3(g * m.x, sign(p.z + uT * .5) * m.y));
}
/* 四周的光：左上一扇大窗、右下一条暖光、背后的夜色，下方是正文那边透上来的天光 */
vec3 env(vec3 d) {
  vec3 key = normalize(vec3(uLit, .62));
  vec3 c = mix(vec3(.030, .042, .095), vec3(.10, .135, .29), smoothstep(.5, -.9, d.y));
  float k = max(dot(d, key), 0.);
  c += vec3(.92, .96, 1.) * (smoothstep(.72, .98, k) * 1.5 + pow(k, 4.) * .5) * (1. + uFlash);
  c += vec3(1., .80, .50) * smoothstep(.90, .985, dot(d, normalize(vec3(.74, .46, .42)))) * 1.35;
  c += vec3(.60, .46, 1.) * pow(max(dot(d, normalize(vec3(-.82, .30, .28))), 0.), 6.) * .75;
  c += vec3(.36, .82, 1.) * pow(max(dot(d, normalize(vec3(.55, -.72, .2))), 0.), 8.) * .8;
  c += uDawn * pow(max(d.y, 0.), 3.) * .55;
  return c;
}
/* 玻璃后面：真实的星空（往后隔一段），亮度提一点，像被字聚起来的光 */
vec3 behind(vec3 p, vec3 d) {
  float z = max(-d.z, .12);
  vec2 q = p.xy + d.xy / z * (uEm * .55 + uT + p.z);
  return texture(uK, (q * uKr.xy + uKr.zw)).rgb * 3.2;
}
/* 在玻璃里走到下一次碰壁 */
float inside(vec3 p, vec3 d) {
  float t = .35;
  for (int i = 0; i < 18; i++) {
    float s = -body(p + d * t);
    if (s < .04) break;
    t += max(s, .3);
  }
  return t;
}
void main() {
  vec2 px = v * uR;
  vec3 ro = vec3(px, 0.), rd = normalize(vec3(uV + (px - uR * .5) / (uEm * 13.), -1.));
  float far = uT / -rd.z, t = 0., m = 1e3, tm = 0.;
  if (sd(px) < uT * 1.2 + 2.) for (int i = 0; i < 40; i++) {
    float s = body(ro + rd * t);
    if (s < m) { m = s; tm = t; }
    if (s < .03 || t > far) break;
    t += max(s, .12);
  }
  /* 光从左上穿过玻璃，在右下后方落一片淡淡的亮 */
  float spill = smoothstep(uEm * .16, -uEm * .05, sd(px + uLit * uEm * .13));
  vec3 pool = vec3(.30, .40, .86) * spill * .13 * (1. + uFlash * .8);
  float shade = smoothstep(uEm * .07, -uEm * .03, sd(px + uLit * uEm * .045)) * .42;
  vec4 back = vec4(pool, shade);
  float cover = clamp(1. - (m - .03) / uPx, 0., 1.);
  if (cover <= 0.) { o = back; return; }

  vec3 p = ro + rd * tm, n = normal(p);
  float c0 = clamp(dot(n, -rd), 0., 1.), fr = .042 + .958 * pow(1. - c0, 5.);
  vec3 refl = env(reflect(rd, n));

  /* 三个颜色各走各的 */
  vec3 thru = vec3(0.), len = vec3(0.), qn = vec3(0.); vec2 mid = p.xy;
  for (int k = 0; k < 3; k++) {
    float ior = 1.43 + .035 * float(k);
    vec3 d = refract(rd, n, 1. / ior), q = p;
    float L = 0.; vec3 c = vec3(0.), w = vec3(k == 0, k == 1, k == 2);
    for (int j = 0; j < 2; j++) {
      float s = inside(q, d);
      q += d * s; L += s;
      vec3 qq = normal(q);
      if (k == 1 && j == 0) { mid = p.xy + d.xy * s * .5; qn = qq; }
      vec3 e = refract(d, -qq, ior);
      if (dot(e, e) > .01) {                          // 出去了：看到后面的星空，侧着出去的看到四周的光
        float side = smoothstep(.15, .8, length(e.xy));
        c = behind(q, e) * (1. - side * .6) + env(e) * (.25 + side);
        break;
      }
      d = reflect(d, -qq);                            // 全反射，再走一段
      c = env(d) * .55;
    }
    thru += w * c; len += w * L;
  }
  /* 吸收：走得越长越蓝越深；散射：玻璃里微微发乳，光从亮的一侧浸过来 */
  vec3 keep = exp(-len / uEm * vec3(2.1, 1.35, .42));
  float rim = smoothstep(-uEm * .075, -uEm * .004, sd(p.xy));   // 笔画中间更透，越靠边越聚光
  float haze = (1. - exp(-len.g / uEm * 3.1)) * mix(.50, 1., rim);
  vec3 crystal = texture(uF, mid / 256. + n.xy * .05).rgb;
  float down = v.y;
  vec3 milk = mix(vec3(.90, .95, 1.), vec3(.60, .66, 1.), smoothstep(.15, .95, down));
  milk = mix(milk, vec3(.80, .66, 1.), .45 * smoothstep(.35, .0, abs(v.x - .62)) * smoothstep(.3, .8, down));
  milk = mix(milk, vec3(1., .88, .70), .30 * smoothstep(.75, 1., v.x));
  float soak = .60 + .40 * smoothstep(-.9, .9, dot(normalize(vec3(uLit, .5)), n)) + .35 * pow(max(dot(qn.xy, -normalize(uLit)), 0.), 2.);
  vec3 col = thru * keep + milk * (.50 + .74 * crystal) * haze * soak * (1. + .35 * uFlash);
  col *= mix(vec3(.62, .68, .86), vec3(1.), smoothstep(.02, .55, n.z));   // 侧壁：光走得最远的地方，沉下去一层
  col = mix(col, refl, fr) + refl * .10;
  /* 细高光：棱线上的一丝白 */
  vec3 h = normalize(normalize(vec3(uLit, .62)) - rd);
  col += vec3(1.) * pow(max(dot(n, h), 0.), 90.) * (1.25 + uFlash);
  col += vec3(1., .86, .62) * pow(max(dot(n, normalize(normalize(vec3(.74, .46, .42)) - rd)), 0.), 70.) * .7;
  col = col / (1. + max(col - .82, 0.) * .72);         // 高光压肩
  o = vec4(col, 1.) * cover + back * (1. - cover);
}`;

  /* ---------------------------------------------------------- 字形 → 距离场（一维抛物线包络，两趟） */
  function edt1(f, off, step, n, d, v, z) {
    var k = 0, q, s, r;
    v[0] = 0; z[0] = -1e20; z[1] = 1e20;
    for (q = 0; q < n; q++) d[q] = f[off + q * step];
    for (q = 1; q < n; q++) {
      do { r = v[k]; s = (d[q] - d[r] + q * q - r * r) / (q - r) / 2; } while (s <= z[k] && --k > -1);
      k++; v[k] = q; z[k] = s; z[k + 1] = 1e20;
    }
    for (q = 0, k = 0; q < n; q++) { while (z[k + 1] < q) k++; r = v[k]; f[off + q * step] = d[r] + (q - r) * (q - r); }
  }
  function edt(g, w, h, d, v, z) {
    for (var x = 0; x < w; x++) edt1(g, x, w, h, d, v, z);
    for (var y = 0; y < h; y++) edt1(g, y * w, 1, w, d, v, z);
  }
  function blur(s, t, w, h, dx) {
    var n = w * h;
    for (var i = 0; i < n; i++) { var p = i - dx < 0 ? i : i - dx, q = i + dx >= n ? i : i + dx; t[i] = (s[p] + s[q]) * 0.25 + s[i] * 0.5; }
  }
  function field(img, w, h, scale) {
    var n = w * h, a = new Float32Array(n), b = new Float32Array(n), m = Math.max(w, h), out = new Float32Array(n);
    for (var i = 0; i < n; i++) {
      var t = img[i * 4 + 3] / 255;
      if (t >= 0.996) { a[i] = 0; b[i] = 1e20; } else if (t <= 0.004) { a[i] = 1e20; b[i] = 0; }
      else { var u = Math.max(0, 0.5 - t), q = Math.max(0, t - 0.5); a[i] = u * u; b[i] = q * q; }
    }
    var d = new Float64Array(m), v = new Uint16Array(m), z = new Float64Array(m + 1);
    edt(a, w, h, d, v, z); edt(b, w, h, d, v, z);
    for (i = 0; i < n; i++) out[i] = (Math.sqrt(a[i]) - Math.sqrt(b[i])) / scale;
    /* 轻轻抹平一点：光线在侧壁上反复折返，距离场里半个像素的毛刺都会变成噪点 */
    for (var pass = 0; pass < 2; pass++) { blur(out, a, w, h, 1); blur(a, out, w, h, w); }
    return out;
  }

  function mount(o) {
    var ttl = o.ttl, spans = [].slice.call(ttl.querySelectorAll('span')), root = doc.documentElement;
    if (!spans.length || !win.WebGL2RenderingContext) return null;
    var gl = null, cv = null, img = null, prog, U = {}, tex = {}, box, S, em, slow = false, cost = 0, lost = false, url = '';
    var tilt = [0, 0], aim = [0, 0], flash = 0, flashTo = 0, raf = 0, dead = false;

    function setup() {
      cv = doc.createElement('canvas'); cv.className = 'glass'; cv.setAttribute('aria-hidden', 'true');
      gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
      if (!gl) return false;
      var info = gl.getExtension('WEBGL_debug_renderer_info'), name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
      slow = /swiftshader|llvmpipe|software|basic render/i.test(name);
      prog = gl.createProgram();
      [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(function (x) {
        var s = gl.createShader(x[0]); gl.shaderSource(s, x[1]); gl.compileShader(s); gl.attachShader(prog, s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) mount.error = gl.getShaderInfoLog(s);
      });
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
      gl.useProgram(prog);
      ['uS', 'uK', 'uF', 'uR', 'uV', 'uLit', 'uKr', 'uT', 'uB', 'uPx', 'uEm', 'uFlash', 'uDawn'].forEach(function (k) { U[k] = gl.getUniformLocation(prog, k); });
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      var a = gl.getAttribLocation(prog, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); lost = true; cancelAnimationFrame(raf); raf = 0; });
      cv.addEventListener('webglcontextrestored', function () { lost = false; if (!dead) { drop(); if (!resize()) fail(); } });
      return true;
    }
    function texture(unit, name, wrap, mip) {
      var t = tex[name] || (tex[name] = gl.createTexture());
      gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
      gl.uniform1i(U[name], unit);
    }
    /** 量字：每个字母按浏览器自己排好的位置画，字距、字体回退都不用猜 */
    function shape() {
      var cs = getComputedStyle(spans[0]), base = ttl.getBoundingClientRect(), all = [];
      em = parseFloat(cs.fontSize);
      var pad = Math.ceil(em * 0.26), x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      spans.forEach(function (s) {
        var probe = doc.createElement('i'); probe.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
        s.appendChild(probe);
        var by = probe.getBoundingClientRect().bottom - base.top, node = s.firstChild, r = doc.createRange();
        for (var i = 0; i < node.length; i++) {
          r.setStart(node, i); r.setEnd(node, i + 1);
          var q = r.getBoundingClientRect(); all.push([node.data[i], q.left - base.left, by]);
          x0 = Math.min(x0, q.left - base.left); x1 = Math.max(x1, q.right - base.left);
        }
        probe.remove();
        y0 = Math.min(y0, by - em * 0.80); y1 = Math.max(y1, by + em * 0.28);
      });
      box = { x: Math.floor(x0 - pad), y: Math.floor(y0 - pad), w: Math.ceil(x1 - x0 + pad * 2), h: Math.ceil(y1 - y0 + pad * 2) };
      var ss = Math.min(2, Math.max(1.25, win.devicePixelRatio || 1));
      if (box.w * box.h * ss * ss > 760000) ss = Math.sqrt(760000 / box.w / box.h);
      var c = doc.createElement('canvas'), g; c.width = Math.round(box.w * ss); c.height = Math.round(box.h * ss);
      g = c.getContext('2d', { willReadFrequently: true }); g.setTransform(c.width / box.w, 0, 0, c.height / box.h, 0, 0);
      g.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + em + 'px ' + cs.fontFamily; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff';
      all.forEach(function (q) { g.fillText(q[0], q[1] - box.x, q[2] - box.y); });
      texture(0, 'uS', gl.CLAMP_TO_EDGE);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, c.width, c.height, 0, gl.RED, gl.FLOAT, field(g.getImageData(0, 0, c.width, c.height).data, c.width, c.height, ss));
    }
    /** 字后面那片真的星空：从首页画好的画布上裁下来 */
    function backdrop() {
      var r = ttl.getBoundingClientRect(), k = o.sky.width / (parseFloat(o.sky.style.width) || innerWidth), m = em * 0.6;
      var w = Math.ceil(box.w + m * 2), h = Math.ceil(box.h + m * 2), c = doc.createElement('canvas'), g;
      c.width = w; c.height = h; g = c.getContext('2d');
      g.fillStyle = '#0b0e14'; g.fillRect(0, 0, w, h);
      g.drawImage(o.sky, (r.left + box.x - m) * k, (r.top + scrollY + box.y - m) * k, w * k, h * k, 0, 0, w, h);
      texture(1, 'uK', gl.CLAMP_TO_EDGE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
      gl.uniform4f(U.uKr, 1 / w, 1 / h, m / w, m / h);
    }
    function dropImg() { if (img) img.remove(); img = null; if (url) URL.revokeObjectURL(url); url = ''; }
    function drop() { tex = {}; if (cv) cv.remove(); cv = gl = null; }
    function fail() { drop(); dropImg(); root.classList.remove('glass-on'); }
    function place(x) { x.style.left = box.x + 'px'; x.style.top = box.y + 'px'; x.style.width = box.w + 'px'; x.style.height = box.h + 'px'; }

    function paint() {
      gl.uniform2f(U.uV, -0.34 - tilt[0] * 0.16, -0.32 - tilt[1] * 0.14);
      gl.uniform2f(U.uLit, -0.58 + tilt[0] * 0.24, -0.66 + tilt[1] * 0.2);
      gl.uniform1f(U.uFlash, flash);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    /** 画完这一帧就定格成图片，释放显卡资源（手机、软件渲染） */
    function freeze() {
      if (!cv || lost) return;
      flash = 0; paint();
      var c = cv, g = gl;
      c.toBlob(function (b) {
        if (!b || dead || cv !== c) return;
        var im = new Image(), u = URL.createObjectURL(b);
        im.className = 'glass'; im.alt = ''; im.setAttribute('aria-hidden', 'true');
        im.onload = function () {
          if (cv !== c) { URL.revokeObjectURL(u); return; }
          dropImg(); place(im); im.style.transition = 'none'; ttl.appendChild(im); img = im; url = u;
          requestAnimationFrame(function () { requestAnimationFrame(function () {
            im.style.transition = '';
            if (cv === c) drop(); else c.remove();
            var x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext();
          }); });
        };
        im.src = u;
      });
    }
    var fixed = o.touch || o.still, later = 0;
    function resize() {
      if (dead) return false;
      if (!gl && !setup()) return false;
      if (lost) return true;
      clearTimeout(later);
      shape();
      S = Math.min(2, Math.max(1.6, win.devicePixelRatio || 1));
      cv.width = Math.round(box.w * S); cv.height = Math.round(box.h * S); gl.viewport(0, 0, cv.width, cv.height);
      texture(2, 'uF', gl.REPEAT, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, o.tile); gl.generateMipmap(gl.TEXTURE_2D);
      backdrop();
      gl.uniform2f(U.uR, box.w, box.h); gl.uniform1f(U.uEm, em);
      gl.uniform1f(U.uT, em * 0.17); gl.uniform1f(U.uB, em * 0.034); gl.uniform1f(U.uPx, 1 / S);
      gl.uniform3f(U.uDawn, o.dawn[0], o.dawn[1], o.dawn[2]);
      var one = new Uint8Array(4), t0 = performance.now(); paint(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, one);
      cost = performance.now() - t0;
      if (!slow) { t0 = performance.now(); paint(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, one); cost = performance.now() - t0; }
      if (gl.isContextLost() || gl.getError()) return false;
      paint();
      place(cv); if (!cv.parentNode) ttl.appendChild(cv);
      root.classList.add('glass-on');
      /* 手机把开屏那一下扫光演完再定格；软件渲染立刻定格 */
      if (slow || cost > 40) freeze(); else if (fixed) later = setTimeout(freeze, img || o.still ? 0 : 4200);
      return true;
    }
    /* 停下来就不再有任何一帧 */
    function step() {
      raf = 0;
      if (!cv || lost || dead) return;
      var a = (aim[0] - tilt[0]), b = (aim[1] - tilt[1]), c = flashTo - flash;
      tilt[0] += a * 0.14; tilt[1] += b * 0.14; flash += c * 0.07;
      paint();
      if (Math.abs(a) + Math.abs(b) + Math.abs(c) > 0.004) raf = requestAnimationFrame(step);
    }
    function kick() { if (!raf && cv && !lost && !dead) raf = requestAnimationFrame(step); }
    if (!fixed) win.addEventListener('pointermove', function (e) {
      if (!cv || slow || cost > 14 || e.pointerType === 'touch' || scrollY > innerHeight * 0.5 || root.classList.contains('in-map')) return;
      aim[0] = (e.clientX / innerWidth - 0.5) * 2; aim[1] = (e.clientY / innerHeight - 0.5) * 2; kick();
    }, { passive: true });

    if (!resize()) { fail(); return null; }
    return {
      get info() { return { slow: slow, cost: Math.round(cost), box: box, live: !!cv, img: !!img, error: mount.error }; },
      resize: function () { if (!resize()) fail(); },
      /** 开屏那道光扫过来的一刻，字里亮一下再落回去（显卡画得动才演） */
      sweep: function () { if (!cv || slow || cost > 14 || o.still) return; flash = 1.1; flashTo = 0; kick(); },
      stop: function () { dead = true; cancelAnimationFrame(raf); clearTimeout(later); fail(); }
    };
  }
  win.MGGlass = { mount: mount };
})(window);
