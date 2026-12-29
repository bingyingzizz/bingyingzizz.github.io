# 在局部有限闭加细上取极大提升，再作维数转移
`imp.soft-sheaf-acyclic` · 推出 · strong 边 · 根 `../`

`lem.zorn` Zorn 引理 + `def.soft-sheaf` 软层 + `def.sheaf` 层 + `prop.paracompact-closed-refinement` 闭加细 + `prop.locally-finite-closure` 局部有限族的闭包公式 + `prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `prop.sheaf-epi-criterion` 满态射的局部判据 + `cor.section-functor-limits` 截面函子保小极限 + `prop.closed-cover-mayer-vietoris` 闭覆盖的 Mayer–Vietoris 列 + `thm.pushforward-enough-injectives` 足够多内射层 + `prop.injective-sheaf-flabby` 内射层松弛 + `prop.fine-flabby-soft` 松弛层与细层的软性 + `thm.derived-long-exact` 导出函子的长正合列 + `def.sheaf-cohomology` 层上同调 → `thm.soft-sheaf-acyclic` 软层无环（Godement）

**维数转移。** 由 `thm.pushforward-enough-injectives` 选取单射 $A\hookrightarrow I$ 到内射层。由 `prop.injective-sheaf-flabby`，$I$ 松弛，再由 `prop.fine-flabby-soft`，$I$ 软。对 

> 续见 proofs/imp.soft-sheaf-acyclic.17.md
