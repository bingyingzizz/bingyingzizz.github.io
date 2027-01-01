# Cauchy–Riemann 方程 $\implies$ 保角性即全纯且导数非零
`imp.conformal` · 推出 · strong 边 · 根 `../`

`thm.cauchy-riemann` Cauchy–Riemann 方程 + `def.holomorphic` 全纯函数 → `prop.conformal-iff` 保角性

**(iii) 反例。** $f(z) = z^2$ 在 $0$ 处：$f'(0) = 0$，取过 $0$ 的两条射线 $\arg z = 0$ 与 $\arg z = \pi/4$，像的辐角变成 $0$ 与 $\pi/2$ —— 夹角从 $\pi/4$ 变成 $\pi/2$，**加倍**。这里比较的是像射线本身的方向，原参数化下像曲线在顶点的速度为零，已不符合保角要求。

$f(z) = \bar z$ 保持夹角大小但把定向翻过来（$\partial f/\partial \bar z = 1 \ne 0$），所以不在「保向」含义的保角范围内。

$\blacksquare$
