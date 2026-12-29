# 用 Zorn 引理取极大提升，再作维数转移
`imp.flabby-sheaf-acyclic` · 推出 · strong 边 · 根 `../`

`def.flabby-sheaf` 松弛层 + `def.sheaf` 层 + `prop.sheaf-epi-criterion` 满态射的局部判据 + `cor.section-functor-limits` 截面函子保小极限 + `lem.zorn` Zorn 引理 + `thm.pushforward-enough-injectives` 足够多内射层 + `prop.injective-sheaf-flabby` 内射层松弛 + `thm.derived-long-exact` 导出函子的长正合列 + `def.sheaf-cohomology` 层上同调 → `prop.flabby-sheaf-acyclic` 松弛层无环

**截面提升。** 给定 $c\in C(U)$。考虑所有偶 $(V,b)$，其中 $V\subseteq U$ 开，$b\in B(V)$ 的像为 $c|_V$。规定 $(V,b)\le(V',b')$ 当且仅当 $V\subseteq V'$ 且 $b'|_V=b$。空链以 $(\emptyset,0)$ 为上界。对非空链，各 $b$ 在交集上相等，按层条件粘合到诸 $V$ 的并，所得截面仍映到 $c$，给出上界。由 `lem.zorn`，存在极大元 $(V,b)$。

> 续见 proofs/imp.flabby-sheaf-acyclic.2.md
