# 从测地极坐标的角向长度求周长的三次项
`imp.egregium-polar` · 推出 · strong 边 · 根 `../`

`lem.gauss-lemma` Gauss 引理 + `lem.normal-coord-euclidean` 法坐标的欧氏性 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `def.curvature-tensor` Riemann 曲率张量 + `def.gauss-curvature` Gauss 曲率 → `prop.geodesic-circle-length` 小测地圆周长与曲率

**极坐标中的长度。** 由 `lem.normal-coord-euclidean`，可在 $p$ 附近使用法坐标。去掉中心后，`lem.gauss-lemma` 给出度量 $\mathrm d\rho^2+G(\rho,\theta)\,\mathrm d\theta^2$。令 $J=\sqrt G$。沿圆周的速度为 $J$，故
$$L(\rho)=\int_0^{2\pi}J(\rho,\theta)\,\mathrm d\theta.$$

> 续见 proofs/imp.egregium-polar.2.md
