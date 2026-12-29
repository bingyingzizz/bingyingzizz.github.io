# 一般正交标架下的局部公式与三角剖分
`imp.gauss-bonnet` · 推出 · strong 边 · 根 `../`

`def.geodesic-curvature` 测地曲率 + `def.gauss-curvature` Gauss 曲率 + `prop.levi-civita-connection` Levi-Civita 联络存在唯一性 + `def.curvature-tensor` Riemann 曲率张量 + `thm.stokes` Stokes 定理 + `thm.euler-characteristic` Euler 示性数 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `thm.winding-homotopy` 绕数的同伦不变性 → `thm.gauss-bonnet` Gauss–Bonnet 定理

角连接两侧切向；按分段正则边界的通常假设排除尖点，故两侧切向不反向，连接随插值连续变化，故方向圈的绕数不变。于是 $\int\mathrm{d}\theta + \sum_{i}(\pi - \alpha_{i}) = 2\pi$（$\alpha_{i}$ 是顶点处的内角：顶点处的转角要用外角 $\pi - \alpha_{i}$ 补齐，分段光滑时也成立）。

> 续见 proofs/imp.gauss-bonnet.5.md
