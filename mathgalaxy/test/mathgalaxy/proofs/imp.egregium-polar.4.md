# 从测地极坐标的角向长度求周长的三次项
`imp.egregium-polar` · 推出 · strong 边 · 根 `../`

`lem.gauss-lemma` Gauss 引理 + `lem.normal-coord-euclidean` 法坐标的欧氏性 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `def.curvature-tensor` Riemann 曲率张量 + `def.gauss-curvature` Gauss 曲率 → `prop.geodesic-circle-length` 小测地圆周长与曲率

**处理中心。** 极坐标在中心退化，不能直接把 $\rho=0$ 代进分母。在法坐标下角向量为 $\rho u^{\prime}(\theta)$，因此
$$J=\rho\sqrt{g_{\rho u}(u^{\prime},u^{\prime})}=\rho+O(\rho^3).$$
这里用了中心度量为单位矩阵、各一阶偏导数为零，且 $\|u^{\prime}\|=1$。根号内的光滑函数在中心等于一，故可取 $J(0,\theta)=0$、$J_\rho(0,\theta)=1$。又 $K(\exp_p(\rho u))=K(p)+O(\rho)$。这些余项可对所有方向统一估计，因为相应导数在一个小闭坐标球上有界。

> 续见 proofs/imp.egregium-polar.5.md
