# 一般正交标架下的局部公式与三角剖分
`imp.gauss-bonnet` · 推出 · strong 边 · 根 `../`

`def.geodesic-curvature` 测地曲率 + `def.gauss-curvature` Gauss 曲率 + `prop.levi-civita-connection` Levi-Civita 联络存在唯一性 + `def.curvature-tensor` Riemann 曲率张量 + `thm.stokes` Stokes 定理 + `thm.euler-characteristic` Euler 示性数 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `thm.winding-homotopy` 绕数的同伦不变性 → `thm.gauss-bonnet` Gauss–Bonnet 定理

$$2\pi\left(V-E+F\right) = 2\pi\left(V_{i}+V_{b}-\frac{3F+V_{b}}{2}+F\right) = 2\pi V_{i}+\pi V_{b}-\pi F .$$
两端相同，且 $V-E+F = \chi(M)$ 与剖分无关，故
$$\int_{M}K\,\mathrm{d}A+\int_{\partial M}k_{g}\,\mathrm{d}s+\sum_{v\in\partial M}(\pi-\alpha_{v}) = 2\pi\chi(M).$$
任意拓扑闭圆盘的 Euler 示性数为一，故局部公式也适用于不在单个坐标片中的圆盘。**第四步：闭曲面的特例与数值。** $\partial M = \emptyset$ 时边界项消失，得 

> 续见 proofs/imp.gauss-bonnet.13.md
