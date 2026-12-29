# 按各分量的开闭逆像粘合
`imp.condensed-coproduct-clopens` · 推出 · strong 边 · 根 `../`

`def.condensed-set` 凝聚态集 + `def.sheaf` 层 → `prop.underlying-preserves-coproduct` 凝聚态化保不交并

给定任意凝聚态集 $F$ 和各分量上的态射 $\underline{X_i}\to F$。对紧 Hausdorff 空间 $S$ 及连续映射 $h:S\to\coprod_iX_i$，各 $S_i=h^{-1}(X_i)$ 开闭，仅有限多个非空。限制 $h$ 至这些块并应用所给态射，得到 $F(S_i)$ 的截面。由有限不交覆盖的层条件，它们唯一粘合为 $F(S)$ 的截面。分块随探针拉回，故粘合自然。所构造的态射在每个分量上是给定态射，且由各块上的限制唯一确定，这就是余积泛性质。
