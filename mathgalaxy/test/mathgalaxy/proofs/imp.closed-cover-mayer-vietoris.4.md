# 在每点的茎上写出对角嵌入与作差
`imp.closed-cover-mayer-vietoris` · 推出 · strong 边 · 根 `../`

`prop.closed-embedding-pushforward` 闭嵌入的层推前 + `prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `prop.sheaf-stalk-iso` 茎判别层同构 + `thm.derived-long-exact` 导出函子的长正合列 + `thm.pushforward-enough-injectives` 足够多内射层 + `cor.section-functor-limits` 截面函子保小极限 + `prop.cohomology-functoriality` 上同调的函子性 → `prop.closed-cover-mayer-vietoris` 闭覆盖的 Mayer–Vietoris 列

**长正合列。** 对整体截面函子用 `thm.derived-long-exact`，再由 `prop.closed-embedding-pushforward` 把 $H^n(X,i_{k*}(F|_{Z_k}))$ 换成 $H^n(Z_k,F|_{Z_k})$，$Z_{12}$ 同理。

> 续见 proofs/imp.closed-cover-mayer-vietoris.5.md
