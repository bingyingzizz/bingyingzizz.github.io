# 在单位元处求值，再用推前与括号可交换
`imp.mf-left-invariant` · 推出 · strong 边 · 根 `../`

`def.left-invariant-field` 左不变向量场 + `def.lie-group` Lie 群 + `prop.vector-fields-lie-algebra` 光滑向量场的 Lie 代数 + `prop.differential-chain-rule` 切映射的链式法则 + `def.lie-bracket` Lie 括号 + `prop.related-vector-fields` 相关向量场的括号 + `def.lie-algebra-of-group` Lie 群的 Lie 代数 → `prop.left-invariant-fields` 左不变场的求值与括号

**(2) 括号封闭。** 由 `prop.related-vector-fields`，对微分同胚 $F$，推前与括号可交换，即 $F_*[X,Y]=[F_*X,F_*Y]$。取 $F = L_{g}$，左不变性就是 $(L_g)_*X=X$、$(L_g)_*Y=Y$，于是 $(L_g)_*[X,Y]=[X,Y]$，即 $[X,Y]$ 左不变。

> 续见 proofs/imp.mf-left-invariant.5.md
