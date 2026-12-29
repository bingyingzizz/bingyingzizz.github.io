# 在每点的茎上写出对角嵌入与作差
`imp.closed-cover-mayer-vietoris` · 推出 · strong 边 · 根 `../`

`prop.closed-embedding-pushforward` 闭嵌入的层推前 + `prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `prop.sheaf-stalk-iso` 茎判别层同构 + `thm.derived-long-exact` 导出函子的长正合列 + `thm.pushforward-enough-injectives` 足够多内射层 + `cor.section-functor-limits` 截面函子保小极限 + `prop.cohomology-functoriality` 上同调的函子性 → `prop.closed-cover-mayer-vietoris` 闭覆盖的 Mayer–Vietoris 列

由 `prop.closed-embedding-pushforward`，在 $x\in Z_{12}$ 处的茎列是
$$0\to F_x\xrightarrow{s\mapsto(s,s)}F_x\oplus F_x\xrightarrow{(s,t)\mapsto s-t}F_x\to0,$$
它正合。若 $x\in Z_1\setminus Z_2$，第二个直和项与末项的茎为零，茎列成为 $0\to F_x\xrightarrow{1}F_x\to0\to0$。$x\in Z_2\setminus Z_1$ 时相同。因 $X=Z_1\cup Z_2$，每点都属这些情形之一。取茎正合，故这个层列的上同调层各茎为零，由 `prop.sheaf-stalk-iso` 它们为

> 续见 proofs/imp.closed-cover-mayer-vietoris.3.md
