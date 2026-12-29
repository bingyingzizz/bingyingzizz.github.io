# 由生成元构造局部满射，再对核对取商
`imp.canonical-sheaf-representability` · 推出 · strong 边 · 根 `../`

`def.topos` 拓扑斯 + `def.generator` 生成元集 + `prop.topos-covering-epi` 拓扑斯中覆盖即余积满射 + `def.effective-equivalence` 有效等价关系 + `def.disjoint-coproduct` 不交余积 + `def.universal-effective-equivalence` 万有有效等价关系 + `lem.yoneda` 米田引理 + `thm.sheaf-descent` 层的下降条件 + `prop.site-covering-families-pretopology` 覆盖族构成预拓扑 + `def.canonical-topology` 标准拓扑 + `prop.topos-is-pretopos` 拓扑斯的预拓扑斯性质 + `prop.pretopos-factorization` 满-单分解 → `prop.canonical-sheaf-representability` 拓扑斯上标准层的可表性

**先证可表层的子层可表。** 取 $F\subseteq h_Y$，则 $u$ 给出 $f:U\to Y$。由 `prop.topos-is-pretopos` 与 `prop.pretopos-factorization`，可写 $f=mq$，其中 $q:U\to Q$ 是核对 $R=U\times_Y U$ 的商，$m$ 是单态射。

> 续见 proofs/imp.canonical-sheaf-representability.5.md
