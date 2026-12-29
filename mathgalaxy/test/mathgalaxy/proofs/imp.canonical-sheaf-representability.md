# 由生成元构造局部满射，再对核对取商
`imp.canonical-sheaf-representability` · 推出 · strong 边 · 根 `../`

`def.topos` 拓扑斯 + `def.generator` 生成元集 + `prop.topos-covering-epi` 拓扑斯中覆盖即余积满射 + `def.effective-equivalence` 有效等价关系 + `def.disjoint-coproduct` 不交余积 + `def.universal-effective-equivalence` 万有有效等价关系 + `lem.yoneda` 米田引理 + `thm.sheaf-descent` 层的下降条件 + `prop.site-covering-families-pretopology` 覆盖族构成预拓扑 + `def.canonical-topology` 标准拓扑 + `prop.topos-is-pretopos` 拓扑斯的预拓扑斯性质 + `prop.pretopos-factorization` 满-单分解 → `prop.canonical-sheaf-representability` 拓扑斯上标准层的可表性

**用生成元作局部表示。** 对任意 $X$，全体 $g\to X$（$g\in G$）构成小族。若两个从 $X$ 出发的态射在这些箭头上相同，由 `def.generator` 它们相等。因此从这一族的余积到 $X$ 的态射是满态射，由 `prop.topos-covering-epi` 得到覆盖。

> 续见 proofs/imp.canonical-sheaf-representability.2.md
