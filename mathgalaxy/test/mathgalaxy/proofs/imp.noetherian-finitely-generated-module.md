# 短正合列与有限自由表示
`imp.noetherian-finitely-generated-module` · 推出 · strong 边 · 根 `../`

`prop.noetherian-acc` Noether 环的升链判据 + `cor.noetherian-finite-sum` Noether 模的有限直和 + `prop.noetherian-module-short-exact` Noether 性与短正合列 + `def.finitely-generated-module` 有限生成模 + `def.exact-sequence` 一般正合列 + `def.module-kernel` 模同态的核 → `cor.noetherian-finitely-generated-module` Noether 环上的有限生成模

由环自身的 Noether 模判据，$R$ 是 Noether 模。再用 Noether 模的有限直和结论，$R^n$ 也有这个性质。

对有限生成模 $M$，选取生成元 $m_1,\ldots,m_n$。模同态 $p:R^n\to M$ 将 $(a_i)$ 送到 $\sum_i a_i m_i$，由生成性它是满射。因此 $0\to\ker p\to R^n\to M\to0$ 是短正合列。由短正合列判据，右端的 $M$ 是 Noether 模。
