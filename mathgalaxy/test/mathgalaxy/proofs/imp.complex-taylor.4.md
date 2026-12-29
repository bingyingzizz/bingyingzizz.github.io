# 由圆周积分与几何级数展开全纯函数
`imp.complex-taylor` · 推出 · strong 边 · 根 `../`

`thm.cauchy-integral-formula` Cauchy 积分公式 + `thm.cauchy-higher-derivative` 高阶导数公式 + `thm.geometric-series` 几何级数 + `prop.contour-length-estimate` 围道积分长度估计 + `prop.complex-differentiable-continuous` 复可微蕴含连续 + `thm.evt` 最值定理 + `prop.weierstrass-m-test` Weierstrass 判别法 → `thm.taylor-complex` 全纯函数的 Taylor 展开

最后一步是高阶导数公式（把 $z$ 换成 $a$）。

**一致收敛。** 对任意非空紧集 $K \subset B(a, R)$，取 $\rho$ 使 $K \subset B(a, \rho) \subset B(a, R)$，记 $c_n=f^{(n)}(a)/n!$。由上式的积分表示和`prop.contour-length-estimate`，$|c_n| \le \|f\|_{\partial B(a, \rho)}/\rho^n$，紧集上到圆心距离的最大值严格小于所选半径，故以两者之比为公比的几何级数乘圆周上模的最大值就是 $K$ 上收敛的优级数。由 Weierstrass 判别法得一致收敛，空集上结论自动成立。
