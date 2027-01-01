# 先沿有限子集取余积，再取余等化子
`imp.filtered-finite-colimits` · 推出 · strong 边 · 根 `../`

`def.filtered-category` 滤过范畴 + `def.limit` 极限/余极限 + `def.product` 积 / 余积 + `def.equalizer` 等化子 / 余等化子 + `prop.limit-construction` 极限的构造 → `prop.filtered-finite-colimits` 滤过 + 有限余极限 ⟹ 所有小余极限

**任意小余积。** 设 $\{X_s\}_{s \in S}$ 是任一小族。有限子集全体 $\mathcal{P}_{\mathrm{fin}}(S)$ 按 `def.filtered-category`，以包含为序构成**滤过偏序**（两个有限子集的并仍是有限子集），把它看成范畴。对有限子集 $T \subseteq S$ 令 $X_T := \coprod_{s \in T} X_s$（有限余积，存在），$T \subseteq T'$ 时有典范态射 $X_T \to X_{T'}$，这是 $\mathcal{P}_{\mathrm{fin}}(S) \to \mathcal{C}$ 的滤过图。令 $X := \varinjlim_T X_T$（滤过余极限，存在）。它是 $\{X_s\}$ 的余积：到 $Z$ 的一族 $X_s \to Z$ 唯一地给出相容的 $X_T \to Z$（`def.product` 中的有限余积泛性质），也就是一个余锥，从而

> 续见 proofs/imp.filtered-finite-colimits.3.md
