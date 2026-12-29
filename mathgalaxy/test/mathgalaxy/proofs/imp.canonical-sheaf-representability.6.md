# 由生成元构造局部满射，再对核对取商
`imp.canonical-sheaf-representability` · 推出 · strong 边 · 根 `../`

`def.topos` 拓扑斯 + `def.generator` 生成元集 + `prop.topos-covering-epi` 拓扑斯中覆盖即余积满射 + `def.effective-equivalence` 有效等价关系 + `def.disjoint-coproduct` 不交余积 + `def.universal-effective-equivalence` 万有有效等价关系 + `lem.yoneda` 米田引理 + `thm.sheaf-descent` 层的下降条件 + `prop.site-covering-families-pretopology` 覆盖族构成预拓扑 + `def.canonical-topology` 标准拓扑 + `prop.topos-is-pretopos` 拓扑斯的预拓扑斯性质 + `prop.pretopos-factorization` 满-单分解 → `prop.canonical-sheaf-representability` 拓扑斯上标准层的可表性

**再对一般层取商。** $h_U\times_F h_U$ 是 $h_{U\times U}$ 的子层，因为成对的截面分别粘合后，它们在 $F$ 中的像由分离性仍相同。由上一步该子层为 $h_R$。逐对象看，这是两个截面在 $F$ 中像相等的关系，故 $R\rightrightarrows U$ 满足 `def.effective-equivalence` 中的等价

> 续见 proofs/imp.canonical-sheaf-representability.7.md
