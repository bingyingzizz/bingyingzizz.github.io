# 将锥解释为下界
`imp.poset-limit-join` · 推出 · strong 边 · 根 `../`

`def.limit` 极限/余极限 + `def.bound` 界与确界 + `def.poset` 偏序集 + `prop.preorder-as-category` 预序集就是「Hom 至多一元」的小范畴 → `prop.poset-limit-join` 偏序集中的极限是确界

设 $\ell$ 是一个下界。按 `def.limit`，它给出极限锥，当且仅当每个下界 $c$ 都有唯一的、与投影相容的态射 $c\to\ell$。唯一性与相容性自动成立，条件只剩 $c\preceq\ell$。按 `def.bound`，这恰好说 $\ell$ 是最大的下界。因此极限存在当且仅当下确界存在。由 `def.poset` 中的反对称性，互相可比的两个最大下界相等，所以这时 $\varprojlim D=\inf_iD(i)$。

把 $P$ 的序反向，锥变成余锥，下界变成上界，就得到余极限与上确界的结论。∎
