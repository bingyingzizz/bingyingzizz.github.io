# 用终拓扑、小测试族与余锥泛性质比较
`imp.cg-equivalent-conditions` · 推出 · strong 边 · 根 `../`

`def.compactly-generated` 紧生成空间 + `def.quotient-topology` 商拓扑 + `def.locally-compact-space` 局部紧空间 + `def.limit` 极限/余极限 + `ax.choice` 选择公理 → `prop.cg-equivalent-conditions` 紧生成空间的等价刻画

宙内。联合映射满，且原像开恰能检测开集，故为商映射。
**(4) 与 (5)。** 对 $Y$ 的每个开集取原像即可由 (4) 得 (5)。反向把 $U$ 的示性函数看作到 Sierpiński 空间 $\{0,1\}$ 的映射，后者唯一非平凡开集为 $\{1\}$。连续性恰指 $U$ 开。
**(5) 与 (6)。** 按 `def.limit`，给定到 $Y$ 的余锥 $(a_f:S\to Y)$，各单点探针定义集合映射 $g:X\to Y$，而箭头 $*\to S$ 的相容性逐点给出 $a_f=gf$，也保证唯一性。由 (5) 此 $g$ 连续，故有 (6)。反过来，若所有 $gf$ 连续，则它们组成余锥，(6) 产生一个连续映射

> 续见 proofs/imp.cg-equivalent-conditions.4.md
