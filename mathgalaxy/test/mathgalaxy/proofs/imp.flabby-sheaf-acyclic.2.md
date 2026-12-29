# 用 Zorn 引理取极大提升，再作维数转移
`imp.flabby-sheaf-acyclic` · 推出 · strong 边 · 根 `../`

`def.flabby-sheaf` 松弛层 + `def.sheaf` 层 + `prop.sheaf-epi-criterion` 满态射的局部判据 + `cor.section-functor-limits` 截面函子保小极限 + `lem.zorn` Zorn 引理 + `thm.pushforward-enough-injectives` 足够多内射层 + `prop.injective-sheaf-flabby` 内射层松弛 + `thm.derived-long-exact` 导出函子的长正合列 + `def.sheaf-cohomology` 层上同调 → `prop.flabby-sheaf-acyclic` 松弛层无环

若有 $x\in U\setminus V$，由 `prop.sheaf-epi-criterion`，存在含 $x$ 的开集 $W\subseteq U$ 和 $b'\in B(W)$，其像为 $c|_W$。由 `cor.section-functor-limits`，截面函子保持核，所以 $b|_{V\cap W}-b'|_{V\cap W}$ 来自 $A(V\cap W)$ 的截面 $a$。由松弛性，$a$ 延拓为 $\tilde a\in A(X)$。于是 $b$ 与 $b'+\tilde a|_W$ 在 $V\cap W$ 上相等，粘合成 $V\cup W$ 上映到 $c$ 的截面，与极大性矛盾。故 $V=U$。

> 续见 proofs/imp.flabby-sheaf-acyclic.3.md
