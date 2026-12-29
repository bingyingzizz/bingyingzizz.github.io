# 显式的收缩同伦与锥的锥
`imp.triangle-rotation` · 推出 · strong 边 · 根 `../`

`def.mapping-cone` 映射锥 + `def.distinguished-triangle` 导出三角 + `def.homotopy` 同伦 → `prop.triangle-rotation` 三角的旋转与延拓

**平移。** 直接比较微分得 $M(-f[-1]) = M(f)[-1]$，含入与投影分别是 $\iota[-1]$、$\pi[-1]$。用 $M(f)[-1]$ 上的 $-1$ 调整符号可知：$(u, v, w)$ 导出 $\implies$ $(-u[-1], -v[-1], -w[-1])$ 导出。

**旋转的逆。** 若旋转后的三角导出，再旋转两次得 $(-f[1], -g[1], -h[1])$ 导出，平移回去即得 $(f, g, h)$ 导出。

**3.** 任给 $f$，锥三角本身就是包含 $f$ 的导出三角。

> 续见 proofs/imp.triangle-rotation.5.md
