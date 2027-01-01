# 生成筛上的相容族就是等化子
`imp.sheaf-descent` · 推出 · strong 边 · 根 `../`

`def.sheaf` 层 + `def.pretopology` 预拓扑 + `def.sieve` 筛 + `def.grothendieck-topology` Grothendieck 拓扑 + `def.fibered-product` 纤维积 / 纤维余积 + `def.equalizer` 等化子 / 余等化子 + `def.natural-transformation` 自然变换 → `thm.sheaf-descent` 层的下降条件

因此，对生成筛 $S_U$ 的层条件，等价于典范限制映射
$F(X)\longrightarrow \operatorname{Eq}\!\left( \prod_i F(X_i)\rightrightarrows \prod_{i,j}F(X_i\times_X X_j) \right)$
为双射。

**层 $\implies$ 覆盖族粘合。** $S_U$ 是覆盖筛，由层条件与 $(*)$ 即得。

> 续见 proofs/imp.sheaf-descent.5.md
