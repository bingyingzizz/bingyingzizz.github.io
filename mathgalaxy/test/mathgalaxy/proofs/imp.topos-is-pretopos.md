# 沿单态射粘合两份对象得平衡性，再对核对取商
`imp.topos-is-pretopos` · 推出 · strong 边 · 根 `../`

`def.topos` 拓扑斯 + `def.pretopos` 预拓扑斯 + `def.universal-colimit` 万有余极限 + `def.disjoint-coproduct` 不交余积 + `def.universal-effective-equivalence` 万有有效等价关系 + `def.effective-equivalence` 有效等价关系 + `lem.kernel-pair-quotient-mono` 核对商的单态射引理 → `prop.topos-is-pretopos` 拓扑斯的预拓扑斯性质

**平衡性。** 设 $m:A\to B$ 既单又满，记两个余积含入为 $\mathrm{in}_1,\mathrm{in}_2:B\to B\sqcup B$。由余积的万有性，$(B\sqcup B)^2$ 是四份 $B\times B$ 的余积，用指标 $(i,j)$ 区分。在 $(1,1)$ 与 $(2,2)$ 两份中取对角线 $B\to B\times B$，在 $(1,2)$ 与 $(2,1)$ 两份中取 $(m,m):A\to B\times B$，记这四支的余积为 $E$。各支都是单态射，由余积万有且不交，$E\to(B\sqcup B)^2$ 的核对也按分支分解，故它仍是单态射。

> 续见 proofs/imp.topos-is-pretopos.2.md
