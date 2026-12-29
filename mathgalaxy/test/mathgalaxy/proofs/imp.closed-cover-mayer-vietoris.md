# 在每点的茎上写出对角嵌入与作差
`imp.closed-cover-mayer-vietoris` · 推出 · strong 边 · 根 `../`

`prop.closed-embedding-pushforward` 闭嵌入的层推前 + `prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `prop.sheaf-stalk-iso` 茎判别层同构 + `thm.derived-long-exact` 导出函子的长正合列 + `thm.pushforward-enough-injectives` 足够多内射层 + `cor.section-functor-limits` 截面函子保小极限 + `prop.cohomology-functoriality` 上同调的函子性 → `prop.closed-cover-mayer-vietoris` 闭覆盖的 Mayer–Vietoris 列

**短正合列。** 由 `prop.topos-morphism-abelian-adjunction`，逆像左伴随于推前，伴随的单位给出限制 $F\to i_{k*}(F|_{Z_k})$。对 $Z_{12}\subseteq Z_k$ 再用一次单位并推前到 $X$，给出限制 $i_{k*}(F|_{Z_k})\to i_{12*}(F|_{Z_{12}})$。经 $Z_1$ 或经 $Z_2$ 的两次限制都是到 $Z_{12}$ 的限制，所以所列两个箭头复合为零。

> 续见 proofs/imp.closed-cover-mayer-vietoris.2.md
