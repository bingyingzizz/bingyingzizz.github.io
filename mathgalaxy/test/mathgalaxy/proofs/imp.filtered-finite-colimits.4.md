# 先沿有限子集取余积，再取余等化子
`imp.filtered-finite-colimits` · 推出 · strong 边 · 根 `../`

`def.filtered-category` 滤过范畴 + `def.limit` 极限/余极限 + `def.product` 积 / 余积 + `def.equalizer` 等化子 / 余等化子 + `prop.limit-construction` 极限的构造 → `prop.filtered-finite-colimits` 滤过 + 有限余极限 ⟹ 所有小余极限

**任意小余极限。** 设 $D : I \to \mathcal{C}$ 是小图。$I$ 的对象与态射各组成小集合，由上一步，余积
$$\Sigma=\coprod_{i\in I}D(i),\qquad \Sigma'=\coprod_{u:i\to j}D(i)$$
都存在。令 $\varphi,\psi:\Sigma'\to\Sigma$ 在分支 $u:i\to j$ 上分别为 $\iota_i$ 和 $\iota_jD(u)$。余等化子是有限余极限，所以 $\varphi,\psi$ 的余等化子存在。由 `prop.limit-construction` 的对偶部分，它就是 $D$ 的余极限。∎
