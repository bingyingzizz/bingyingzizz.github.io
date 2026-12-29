# 由留数与全纯差商恢复两种积分公式
`imp.derived-cif-from-residue` · 推出 · strong 边 · 根 `../`

`thm.residue` 留数定理 + `thm.riemann-removable` Riemann 可去奇点定理 + `thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `prop.winding-integral` 绕数的积分表示 → `thm.cauchy-integral-formula` Cauchy 积分公式

在第一种情形，对正向边界应用留数定理，得 $\oint_{\partial\Omega} f(\zeta)\,\mathrm d\zeta/(\zeta-z)=2\pi i f(z)$。在第二种情形，闭曲线不必简单。因 $h$ 在单连通区域 $U$ 上全纯，Cauchy–Goursat 定理给出 $\oint_\gamma h(\zeta)\,\mathrm d\zeta=0$。余项由绕数积分公式给出 $\oint_\gamma f(\zeta)\,\mathrm d\zeta/(\zeta-z)=2\pi i\,\operatorname{Ind}(\gamma,z)f(z)$。

> 本图中，`thm.riemann-removable` 的证明直接使用 Cauchy 积分公式。`thm.residue` 又依赖留数的良定义，而后者经 `thm.laurent` 也用到该公式。因此这条推导只检验各公式的相容性，不能替代从 `thm.cauchy-goursat` 出发的主证明。
