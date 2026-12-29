# 层 $\iff$ 把余极限变成极限
`imp.topos-sheaf-limits` · 推出 · strong 边 · 根 `../`

`thm.giraud` Giraud 定理 + `prop.topos-covering-epi` 拓扑斯中覆盖即余积满射 + `def.sheaf` 层 + `def.canonical-topology` 标准拓扑 → `prop.topos-sheaf-limits` 拓扑斯上的层即保极限的预层

设 $F:\mathcal T^{\mathrm{op}}\to\mathbf{Set}$。若它是标准拓扑下的层，则由 Giraud 定理有 $F\cong\operatorname{Hom}(-,Z)$。按余极限的泛性质，从余极限到 $Z$ 的态射等价于一族相容态射，故 $F$ 把小余极限送到极限。

反之，假设 $F$ 把小余极限送到极限。先看任意小覆盖族 $(u_i:U_i\to X)$。因可表示预层都是层，对任意 $Z$，从 $X$ 到 $Z$ 的态射一一对应于在各纤维积上相容的态射族 $U_i\to Z$。这正说明下图是余等化子：

$$\coprod_{i,j}U_i\times_XU_j\rightrightarrows\coprod_iU_i\longrightarrow X.$$

> 续见 proofs/imp.topos-sheaf-limits.2.md
