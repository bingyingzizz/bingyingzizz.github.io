# 用极坐标积分将每个圆周的平均按半径加权
`imp.q23-circle-area-average` · 推出 · strong 边 · 根 `../`

`thm.evt` 最值定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.change-of-variables-manifold` 流形上的换元公式 + `thm.fubini-tonelli` Fubini 定理 → `prop.circle-to-area-mean` 圆周均值推出面积均值

映射 $(\rho,\theta)\mapsto a+\rho e^{i\theta}$ 把 $(0,r)\times(0,2\pi)$ 微分同胚地映到 $B(a,r)$ 去掉一条半径所得的开集，Jacobi 行列式为 $\rho$，去掉的半径面积为零。闭圆盘 $\overline{B(a,r)}$ 有界且闭，故由 `cor.heine-borel` 为紧集，由 `thm.evt` $u$ 在其上有界，故相应的积分都绝对收敛，可用`thm.change-of-variables-manifold` 与 `thm.fubini-tonelli`。假设对每个半径 $\rho\in(0,r)$ 都成立，两边乘 $2\pi\rho$ 再对 $\rho$ 积分：

$$\int_0^{r} 2\pi u(a)\,\rho\,\mathrm{d}\rho = \int_0^{r}\int_0^{2\pi} u(a + \rho e^{i\theta})\,\rho\,\mathrm{d}\theta\,\mathrm{d}\rho = \iint_{B(a, r)} u\,\mathrm{d}A.$$

> 续见 proofs/imp.q23-circle-area-average.2.md
