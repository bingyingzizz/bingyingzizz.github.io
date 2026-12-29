# 由生成元构造局部满射，再对核对取商
`imp.canonical-sheaf-representability` · 推出 · strong 边 · 根 `../`

`def.topos` 拓扑斯 + `def.generator` 生成元集 + `prop.topos-covering-epi` 拓扑斯中覆盖即余积满射 + `def.effective-equivalence` 有效等价关系 + `def.disjoint-coproduct` 不交余积 + `def.universal-effective-equivalence` 万有有效等价关系 + `lem.yoneda` 米田引理 + `thm.sheaf-descent` 层的下降条件 + `prop.site-covering-families-pretopology` 覆盖族构成预拓扑 + `def.canonical-topology` 标准拓扑 + `prop.topos-is-pretopos` 拓扑斯的预拓扑斯性质 + `prop.pretopos-factorization` 满-单分解 → `prop.canonical-sheaf-representability` 拓扑斯上标准层的可表性

关系条件。再取万有有效商 $q:U\to Q$。因 $U\times_Q U\simeq R$，$u$ 沿 $q$ 下降，得到局部满的 $h_Q\to F$。若 $a,b:X\to Q$ 的像相同，依次沿 $a,b$ 拉回 $q$。拓扑斯中满态射的拉回仍满，故得到满态射 $e:V\to X$ 和 $a_0,b_0:V\to U$，使 $ae=qa_0$、$be=qb_0$。$a_0,b_0$ 在 $F(V)$ 中的

> 续见 proofs/imp.canonical-sheaf-representability.8.md
