# 在局部有限闭加细上取极大提升，再作维数转移
`imp.soft-sheaf-acyclic` · 推出 · strong 边 · 根 `../`

`lem.zorn` Zorn 引理 + `def.soft-sheaf` 软层 + `def.sheaf` 层 + `prop.paracompact-closed-refinement` 闭加细 + `prop.locally-finite-closure` 局部有限族的闭包公式 + `prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `prop.sheaf-epi-criterion` 满态射的局部判据 + `cor.section-functor-limits` 截面函子保小极限 + `prop.closed-cover-mayer-vietoris` 闭覆盖的 Mayer–Vietoris 列 + `thm.pushforward-enough-injectives` 足够多内射层 + `prop.injective-sheaf-flabby` 内射层松弛 + `prop.fine-flabby-soft` 松弛层与细层的软性 + `thm.derived-long-exact` 导出函子的长正合列 + `def.sheaf-cohomology` 层上同调 → `thm.soft-sheaf-acyclic` 软层无环（Godement）

$0\to A\to I\to I/A\to0$ 用前两条，$I/A$ 软，且 $\Gamma(X,I)\to\Gamma(X,I/A)$ 满。内射层以自身为内射消解，故 $H^n(X,I)=0$（$n\ge1$）。由 `thm.derived-long-exact` 得 $H^1(X,A)=0$ 和 

> 续见 proofs/imp.soft-sheaf-acyclic.18.md
