# 沿单态射粘合两份对象得平衡性，再对核对取商
`imp.topos-is-pretopos` · 推出 · strong 边 · 根 `../`

`def.topos` 拓扑斯 + `def.pretopos` 预拓扑斯 + `def.universal-colimit` 万有余极限 + `def.disjoint-coproduct` 不交余积 + `def.universal-effective-equivalence` 万有有效等价关系 + `def.effective-equivalence` 有效等价关系 + `lem.kernel-pair-quotient-mono` 核对商的单态射引理 → `prop.topos-is-pretopos` 拓扑斯的预拓扑斯性质

$E$ 是等价关系。自反性与对称性由构造给出。检验传递性时，由余积的万有性，把测试对象按三个指标分解成有限个分支的余积。因 $E\to(B\sqcup B)^2$ 单，只需逐支检验。在每一支上，三个底层箭头到 $B$ 都相同。若首尾指标相同，首尾这一对就在对角线中。若首尾指标不同，则至少一段经过交叉分支，故共同的底层箭头经 $m$ 分解，首尾这一对也在交叉分支中。

> 续见 proofs/imp.topos-is-pretopos.3.md
