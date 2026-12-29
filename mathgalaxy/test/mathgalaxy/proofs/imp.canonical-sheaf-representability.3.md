# 由生成元构造局部满射，再对核对取商
`imp.canonical-sheaf-representability` · 推出 · strong 边 · 根 `../`

`def.topos` 拓扑斯 + `def.generator` 生成元集 + `prop.topos-covering-epi` 拓扑斯中覆盖即余积满射 + `def.effective-equivalence` 有效等价关系 + `def.disjoint-coproduct` 不交余积 + `def.universal-effective-equivalence` 万有有效等价关系 + `lem.yoneda` 米田引理 + `thm.sheaf-descent` 层的下降条件 + `prop.site-covering-families-pretopology` 覆盖族构成预拓扑 + `def.canonical-topology` 标准拓扑 + `prop.topos-is-pretopos` 拓扑斯的预拓扑斯性质 + `prop.pretopos-factorization` 满-单分解 → `prop.canonical-sheaf-representability` 拓扑斯上标准层的可表性

$$U=\coprod_{g\in G,\ s\in F(g)} g.$$
各项上的 $s$ 粘为 $u\in F(U)$，由 `lem.yoneda` 得 $p:h_U\to F$。每个 $x\in F(X)$ 限制到 $g\to X$ 后由相应余积注入表示，故 $p$ 局部满。

> 续见 proofs/imp.canonical-sheaf-representability.4.md
