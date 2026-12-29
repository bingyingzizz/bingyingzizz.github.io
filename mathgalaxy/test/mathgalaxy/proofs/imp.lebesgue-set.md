# 对可数稠密常数同时应用微分定理
`imp.lebesgue-set` · 推出 · strong 边 · 根 `../`

`def.limsup-filter` 上、下极限（滤子/网） + `thm.lebesgue-differentiation` Lebesgue 微分定理 + `def.lebesgue-set` Lebesgue 集 + `prop.measure-basic` 测度的基本性质 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `prop.L1-vector-space` L¹ 是向量空间 + `def.null-set` 零集 + `thm.completion` 测度完备化定理 → `thm.lebesgue-set-full` Lebesgue 集几乎处处

**① 对每个复数 $c$ 用一次微分定理。** 固定 $c \in \mathbb{C}$，把微分定理用在函数 $h(x) = |f(x) - c|$ 上（它是 $L^{1}_{loc}$ 的）：存在零集 $E_c$，使对 $x \notin E_c$，

$$\lim_{r\to0} \frac{1}{m(B(x, r))} \int_{B(x, r)} |f(y) - c| dy = |f(x) - c|$$

> 续见 proofs/imp.lebesgue-set.2.md
