# 一般正交标架下的局部公式与三角剖分
`imp.gauss-bonnet` · 推出 · strong 边 · 根 `../`

`def.geodesic-curvature` 测地曲率 + `def.gauss-curvature` Gauss 曲率 + `prop.levi-civita-connection` Levi-Civita 联络存在唯一性 + `def.curvature-tensor` Riemann 曲率张量 + `thm.stokes` Stokes 定理 + `thm.euler-characteristic` Euler 示性数 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `thm.winding-homotopy` 绕数的同伦不变性 → `thm.gauss-bonnet` Gauss–Bonnet 定理

$$\int_{\partial D}k_{g}\,\mathrm{d}s = \int_{\partial D}\mathrm{d}\theta-\int_{\partial D}\omega^{1}_{2} = 2\pi-\sum_{i}(\pi-\alpha_{i})-\int_{D}\mathrm{d}\omega^{1}_{2}.$$
第一项用平面切线转角定理（Petersen，Theorem 2.2.5, p. 47；正向符号见 Theorem 6.4.2, pp. 182–183）：正向平面简单闭曲线计入外角后切方向转一整圈。切向量从坐标分量变成正交标架分量的矩阵是对角元为正的上三角矩阵。将它与单位矩阵线性插值，全程可逆且保定向。沿光滑弧把所得切向量归一化，角点处用有向外

> 续见 proofs/imp.gauss-bonnet.4.md
