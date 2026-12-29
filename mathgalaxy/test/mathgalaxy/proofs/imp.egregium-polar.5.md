# 从测地极坐标的角向长度求周长的三次项
`imp.egregium-polar` · 推出 · strong 边 · 根 `../`

`lem.gauss-lemma` Gauss 引理 + `lem.normal-coord-euclidean` 法坐标的欧氏性 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `def.curvature-tensor` Riemann 曲率张量 + `def.gauss-curvature` Gauss 曲率 → `prop.geodesic-circle-length` 小测地圆周长与曲率

所以 $J_{\rho\rho}=-K(p)\rho+O(\rho^2)$。用 `thm.ftc-riemann-part2` 沿半径积分两次，先得 $J_\rho=1-K(p)\rho^2/2+O(\rho^3)$，再得 $J=\rho-K(p)\rho^3/6+O(\rho^4)$。代回周长积分，统一余项积分后仍为 $O(\rho^4)$，得到所述展开及极限。
