# 从测地极坐标的角向长度求周长的三次项
`imp.egregium-polar` · 推出 · strong 边 · 根 `../`

`lem.gauss-lemma` Gauss 引理 + `lem.normal-coord-euclidean` 法坐标的欧氏性 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `def.curvature-tensor` Riemann 曲率张量 + `def.gauss-curvature` Gauss 曲率 → `prop.geodesic-circle-length` 小测地圆周长与曲率

$$R_{\rho\theta\theta\rho}=\partial_\rho\Gamma^\rho_{\theta\theta}
-\Gamma^\rho_{\theta\theta}\Gamma^\theta_{\rho\theta}
=-\frac{G_{\rho\rho}}2+\frac{G_\rho^2}{4G}=-JJ_{\rho\rho}.$$
除以度量行列式 $G=J^2$，由 `def.gauss-curvature` 得 $J_{\rho\rho}=-KJ$。

> 续见 proofs/imp.egregium-polar.4.md
