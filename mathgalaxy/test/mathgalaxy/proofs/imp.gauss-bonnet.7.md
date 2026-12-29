# 一般正交标架下的局部公式与三角剖分
`imp.gauss-bonnet` · 推出 · strong 边 · 根 `../`

`def.geodesic-curvature` 测地曲率 + `def.gauss-curvature` Gauss 曲率 + `prop.levi-civita-connection` Levi-Civita 联络存在唯一性 + `def.curvature-tensor` Riemann 曲率张量 + `thm.stokes` Stokes 定理 + `thm.euler-characteristic` Euler 示性数 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `thm.winding-homotopy` 绕数的同伦不变性 → `thm.gauss-bonnet` Gauss–Bonnet 定理

$$\int_{D}K\,\mathrm{d}A+\int_{\partial D}k_{g}\,\mathrm{d}s+\sum_{i}(\pi-\alpha_{i}) = 2\pi .$$
**第二步：三角剖分求和。** 引用 do Carmo §4-5 的正则区域三角剖分结果，取从属于正向坐标片的有限剖分，边为分段光滑的正则弧，边界角点均作顶点，必要时把边上的转折点也细分为顶点。于是 $M$ 有 $F$ 个三角形，$E$ 条边（内部 $E_{i}$、边界 $E_{b}$），$V$ 个顶点（内部 $V_{i}$、边界 $V_{b}$）。对每个三角形 $T$ 用局部版。三角形是三边都是测地线段时最简单；一般情

> 续见 proofs/imp.gauss-bonnet.8.md
