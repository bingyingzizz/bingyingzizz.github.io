# 在每点的茎上写出对角嵌入与作差
`imp.closed-cover-mayer-vietoris` · 推出 · strong 边 · 根 `../`

`prop.closed-embedding-pushforward` 闭嵌入的层推前 + `prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `prop.sheaf-stalk-iso` 茎判别层同构 + `thm.derived-long-exact` 导出函子的长正合列 + `thm.pushforward-enough-injectives` 足够多内射层 + `cor.section-functor-limits` 截面函子保小极限 + `prop.cohomology-functoriality` 上同调的函子性 → `prop.closed-cover-mayer-vietoris` 闭覆盖的 Mayer–Vietoris 列

**截面粘合。** 由 `cor.section-functor-limits`，整体截面函子左正合。取短正合列的整体截面，$\Gamma(X,F)$ 恰为 $\Gamma(Z_1,F|_{Z_1})\oplus\Gamma(Z_2,F|_{Z_2})$ 中限制之差为零的那些偶。
