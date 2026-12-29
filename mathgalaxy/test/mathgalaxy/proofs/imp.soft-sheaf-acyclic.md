# 在局部有限闭加细上取极大提升，再作维数转移
`imp.soft-sheaf-acyclic` · 推出 · strong 边 · 根 `../`

`lem.zorn` Zorn 引理 + `def.soft-sheaf` 软层 + `def.sheaf` 层 + `prop.paracompact-closed-refinement` 闭加细 + `prop.locally-finite-closure` 局部有限族的闭包公式 + `prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `prop.sheaf-epi-criterion` 满态射的局部判据 + `cor.section-functor-limits` 截面函子保小极限 + `prop.closed-cover-mayer-vietoris` 闭覆盖的 Mayer–Vietoris 列 + `thm.pushforward-enough-injectives` 足够多内射层 + `prop.injective-sheaf-flabby` 内射层松弛 + `prop.fine-flabby-soft` 松弛层与细层的软性 + `thm.derived-long-exact` 导出函子的长正合列 + `def.sheaf-cohomology` 层上同调 → `thm.soft-sheaf-acyclic` 软层无环（Godement）

**局部提升。** 设 $D\subseteq X$ 闭，$c\in\Gamma(D,C)$。由 `prop.topos-morphism-abelian-adjunction`，逆像正合，所以给定的短正合列限制到 $X$ 的任一子空间后仍正合。由 

> 续见 proofs/imp.soft-sheaf-acyclic.2.md
