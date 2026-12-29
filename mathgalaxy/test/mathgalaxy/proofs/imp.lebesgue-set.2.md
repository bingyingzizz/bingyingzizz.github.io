# 对可数稠密常数同时应用微分定理
`imp.lebesgue-set` · 推出 · strong 边 · 根 `../`

`def.limsup-filter` 上、下极限（滤子/网） + `thm.lebesgue-differentiation` Lebesgue 微分定理 + `def.lebesgue-set` Lebesgue 集 + `prop.measure-basic` 测度的基本性质 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `prop.L1-vector-space` L¹ 是向量空间 + `def.null-set` 零集 + `thm.completion` 测度完备化定理 → `thm.lebesgue-set-full` Lebesgue 集几乎处处

**② 只取可数多个 $c$。** 取 $\mathbb{C}$ 的一个**可数稠密子集** $D$（比如 $\mathbb{Q} + i\mathbb{Q}$），令

$$E = \bigcup_{c \in D} E_c$$

可数多个零集之并仍是零集，故 $m(E) = 0$。

**③ 在 $E$ 外验证**。设 $x \notin E$，任给 $\varepsilon > 0$，取 $c \in D$ 使 $|f(x) - c| < \varepsilon$。则

> 续见 proofs/imp.lebesgue-set.3.md
