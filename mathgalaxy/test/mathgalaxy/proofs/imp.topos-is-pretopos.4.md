# 沿单态射粘合两份对象得平衡性，再对核对取商
`imp.topos-is-pretopos` · 推出 · strong 边 · 根 `../`

`def.topos` 拓扑斯 + `def.pretopos` 预拓扑斯 + `def.universal-colimit` 万有余极限 + `def.disjoint-coproduct` 不交余积 + `def.universal-effective-equivalence` 万有有效等价关系 + `def.effective-equivalence` 有效等价关系 + `lem.kernel-pair-quotient-mono` 核对商的单态射引理 → `prop.topos-is-pretopos` 拓扑斯的预拓扑斯性质

**满态射。** 设 $p:U\to X$ 是满态射。它的核对是等价关系，由 `def.topos` 有万有的有效商 $q:U\to Q$，写 $p=mq$。商映射的任意拉回都是正则满态射，故由 `lem.kernel-pair-quotient-mono`，$m$ 单。$p$ 满，故 $m$ 也满，由平衡性 $m$ 是同构。所以 $p$ 与 $q$ 一样是核对的余等化子，它的任意拉回都是正则满态射。

> 续见 proofs/imp.topos-is-pretopos.5.md
