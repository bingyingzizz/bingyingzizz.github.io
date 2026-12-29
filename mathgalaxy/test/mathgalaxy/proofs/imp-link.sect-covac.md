# 有截面的 Čech 同伦 $\implies$ 任意覆盖上自由复形零调
`imp-link.sect-covac` · 推出 · strong 边 · 根 `../`

`thm.giraud` Giraud 定理 + `prop.sheaf-mono-epi-iso` 层中单满即同构 + `ax.choice` 选择公理 + `thm.sheafification` 层化 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 → `lem.covering-free-acyclic` 覆盖给出的自由复形零调

在一个小景上表示该拓扑斯。令 $P$ 为预层中 $U\to X$ 的逐项像。层化保持有限极限，因而保持单射，所以 $P^\sharp\to X$ 是单射。原满态射经过它，它也是满态射；由 `prop.sheaf-mono-epi-iso` 得 $P^\sharp=X$。又 $P\subseteq X$，故 $U$ 在 $P$ 上的各重纤维积与在 $X$ 上的相同。对每个测试对象 $T$，由选择公理，可从满射 $U(T)\to P(T)$ 的每条纤维中同时选出一点。对元组在首位插入该纤维的选点，对增广项则把基元送到相应选点。线性延拓得 $h$，首面删去插入点，其余面与先删后插成对抵消，故 $\partial h+h\partial=1$。这只需逐项证明

> 续见 proofs/imp-link.sect-covac.2.md
