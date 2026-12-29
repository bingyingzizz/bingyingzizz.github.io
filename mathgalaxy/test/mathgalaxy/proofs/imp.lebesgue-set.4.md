# 对可数稠密常数同时应用微分定理
`imp.lebesgue-set` · 推出 · strong 边 · 根 `../`

`def.limsup-filter` 上、下极限（滤子/网） + `thm.lebesgue-differentiation` Lebesgue 微分定理 + `def.lebesgue-set` Lebesgue 集 + `prop.measure-basic` 测度的基本性质 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `prop.L1-vector-space` L¹ 是向量空间 + `def.null-set` 零集 + `thm.completion` 测度完备化定理 → `thm.lebesgue-set-full` Lebesgue 集几乎处处

故 $L_f^c \subseteq E$。由于所用 Lebesgue 测度已完备化，零集 $E$ 的每个子集均可测，从而 $m(L_f^c) = 0$。∎

> 不可数个零集的并可能覆盖整个空间。选取可数稠密子集后，只需排除可数个零集，就能同时处理所有中心值。
