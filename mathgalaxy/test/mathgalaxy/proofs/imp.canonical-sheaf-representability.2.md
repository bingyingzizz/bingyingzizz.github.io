# 由生成元构造局部满射，再对核对取商
`imp.canonical-sheaf-representability` · 推出 · strong 边 · 根 `../`

`def.topos` 拓扑斯 + `def.generator` 生成元集 + `prop.topos-covering-epi` 拓扑斯中覆盖即余积满射 + `def.effective-equivalence` 有效等价关系 + `def.disjoint-coproduct` 不交余积 + `def.universal-effective-equivalence` 万有有效等价关系 + `lem.yoneda` 米田引理 + `thm.sheaf-descent` 层的下降条件 + `prop.site-covering-families-pretopology` 覆盖族构成预拓扑 + `def.canonical-topology` 标准拓扑 + `prop.topos-is-pretopos` 拓扑斯的预拓扑斯性质 + `prop.pretopos-factorization` 满-单分解 → `prop.canonical-sheaf-representability` 拓扑斯上标准层的可表性

设 $F$ 是标准层。由 `prop.site-covering-families-pretopology` 和 `thm.sheaf-descent` 可对覆盖族用匹配与粘合。空族覆盖始对象 $0$，故 $F(0)$ 为单点。余积注入族也是覆盖，由不交性，同一项与自身的交为该项，异项的交为 $0$，所以 $F$ 把小余积送到积。取


> 续见 proofs/imp.canonical-sheaf-representability.3.md
