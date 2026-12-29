# 由生成元构造局部满射，再对核对取商
`imp.canonical-sheaf-representability` · 推出 · strong 边 · 根 `../`

`def.topos` 拓扑斯 + `def.generator` 生成元集 + `prop.topos-covering-epi` 拓扑斯中覆盖即余积满射 + `def.effective-equivalence` 有效等价关系 + `def.disjoint-coproduct` 不交余积 + `def.universal-effective-equivalence` 万有有效等价关系 + `lem.yoneda` 米田引理 + `thm.sheaf-descent` 层的下降条件 + `prop.site-covering-families-pretopology` 覆盖族构成预拓扑 + `def.canonical-topology` 标准拓扑 + `prop.topos-is-pretopos` 拓扑斯的预拓扑斯性质 + `prop.pretopos-factorization` 满-单分解 → `prop.canonical-sheaf-representability` 拓扑斯上标准层的可表性

单箭头 $q$ 是覆盖。$u$ 在 $R$ 上的两个限制经 $F\subseteq h_Y$ 比较相等，故下降到 $F(Q)$，其在 $h_Y(Q)$ 中的像为 $m$。于是 $h_Q\to F$ 逐项单且局部满。局部原像因单性相容，又由 `def.canonical-topology` 可表预层是层，故原像粘合为唯一全局原像。

> 续见 proofs/imp.canonical-sheaf-representability.6.md
