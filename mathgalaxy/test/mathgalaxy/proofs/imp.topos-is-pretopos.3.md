# 沿单态射粘合两份对象得平衡性，再对核对取商
`imp.topos-is-pretopos` · 推出 · strong 边 · 根 `../`

`def.topos` 拓扑斯 + `def.pretopos` 预拓扑斯 + `def.universal-colimit` 万有余极限 + `def.disjoint-coproduct` 不交余积 + `def.universal-effective-equivalence` 万有有效等价关系 + `def.effective-equivalence` 有效等价关系 + `lem.kernel-pair-quotient-mono` 核对商的单态射引理 → `prop.topos-is-pretopos` 拓扑斯的预拓扑斯性质

按 `def.effective-equivalence` 取有效商 $q:B\sqcup B\to Q$。由交叉分支得 $q\,\mathrm{in}_1m=q\,\mathrm{in}_2m$，消去满态射 $m$ 得 $q\,\mathrm{in}_1=q\,\mathrm{in}_2$。因 $E$ 是 $q$ 的核对，$(\mathrm{in}_1,\mathrm{in}_2):B\to(B\sqcup B)^2$ 经 $E$ 分解。它落在指标为 $(1,2)$ 的一份中，由不交性便经 $A$ 分解，即有 $s:B\to A$ 使 $ms=1_B$。又 $msm=m$ 且 $m$ 单，故 $sm=1_A$，$m$ 是同构。

> 续见 proofs/imp.topos-is-pretopos.4.md
