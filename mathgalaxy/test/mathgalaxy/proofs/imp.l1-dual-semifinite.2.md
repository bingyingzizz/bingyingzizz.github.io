# 可数支撑上的求和泛函与单点测试
`imp.l1-dual-semifinite` · 推出 · strong 边 · 根 `../`

`def.sigma-algebra` σ-代数 + `def.measure` 测度 + `def.semifinite-measure` 半有限测度 + `def.sigma-finite-measure` σ-有限测度 + `prop.duality-isometry` 对偶等距：范数相等 + `prop.finite-integral-positive-set` 有限积分的正值集 σ-有限 + `thm.mct` 单调收敛定理 + `def.measurable-function` 可测函数 → `ex.l1-dual-semifinite` 半有限测度下 L∞ 不一定穷尽 L¹ 的对偶

$$\Phi(f)=\sum_{x\in A}f(x)$$
是绝对收敛的和，定义了连续线性泛函，$|\Phi(f)|\le\|f\|_1$。若有 $g\in L^\infty(\mu)$ 使 $\Phi(f)=\int fg\,d\mu$，对任意 $x\in X$ 取 $f=\mathbf1_{\{x\}}$，就得到 $g(x)=1$ 当 $x\in A$，$g(x)=0$ 当 $x\in B$。因计数测度的唯一零集是空集，此结论不能通过改代表元回避。但 $g^{-1}(\{1\})=A\notin\mathcal M$，与可测性矛盾。故嵌入不满射。
