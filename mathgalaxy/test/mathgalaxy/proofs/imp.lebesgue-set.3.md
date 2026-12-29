# 对可数稠密常数同时应用微分定理
`imp.lebesgue-set` · 推出 · strong 边 · 根 `../`

`def.limsup-filter` 上、下极限（滤子/网） + `thm.lebesgue-differentiation` Lebesgue 微分定理 + `def.lebesgue-set` Lebesgue 集 + `prop.measure-basic` 测度的基本性质 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `prop.L1-vector-space` L¹ 是向量空间 + `def.null-set` 零集 + `thm.completion` 测度完备化定理 → `thm.lebesgue-set-full` Lebesgue 集几乎处处

$$\frac{1}{m(B(x, r))} \int_{B(x, r)} |f(y) - f(x)| dy \le \frac{1}{m(B(x, r))} \int_{B(x, r)} |f(y) - c| dy + |f(x) - c|$$

右边第一项由 ①（$x \notin E_c$）在 $r \to 0$ 时趋于 $|f(x) - c|$，故左端的上极限不超过整个右端的极限，后者 $\le$ $|f(x) - c| + \varepsilon < 2\varepsilon$。令 $\varepsilon \to 0$ ，由左端非负得其极限为 0，即 $x \in L_f$。

> 续见 proofs/imp.lebesgue-set.4.md
