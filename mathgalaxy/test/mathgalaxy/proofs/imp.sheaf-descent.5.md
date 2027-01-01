# 生成筛上的相容族就是等化子
`imp.sheaf-descent` · 推出 · strong 边 · 根 `../`

`def.sheaf` 层 + `def.pretopology` 预拓扑 + `def.sieve` 筛 + `def.grothendieck-topology` Grothendieck 拓扑 + `def.fibered-product` 纤维积 / 纤维余积 + `def.equalizer` 等化子 / 余等化子 + `def.natural-transformation` 自然变换 → `thm.sheaf-descent` 层的下降条件

**覆盖族粘合 $\implies$ 层。** 设 $R$ 覆盖 $X$，且 $R\supseteq S_U$。先由覆盖族 $U$ 的层条件，限制映射 $F(X)\to\operatorname{Hom}(S_U,F)$ 是双射。映射 $F(X)\to\operatorname{Hom}(R,F)$ 是单射：若两个截面在 $R$ 上相同，它们在 $S_U$ 上也相同，故相同。

> 续见 proofs/imp.sheaf-descent.6.md
