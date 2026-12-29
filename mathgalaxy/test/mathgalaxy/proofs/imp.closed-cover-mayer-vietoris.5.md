# 在每点的茎上写出对角嵌入与作差
`imp.closed-cover-mayer-vietoris` · 推出 · strong 边 · 根 `../`

`prop.closed-embedding-pushforward` 闭嵌入的层推前 + `prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `prop.sheaf-stalk-iso` 茎判别层同构 + `thm.derived-long-exact` 导出函子的长正合列 + `thm.pushforward-enough-injectives` 足够多内射层 + `cor.section-functor-limits` 截面函子保小极限 + `prop.cohomology-functoriality` 上同调的函子性 → `prop.closed-cover-mayer-vietoris` 闭覆盖的 Mayer–Vietoris 列

还要核对所得箭头是限制。由 `thm.pushforward-enough-injectives` 取内射消解 $F\to I^\bullet$ 及拟同构 $i_k^{-1}I^\bullet\to J^\bullet$，其中 $J^\bullet$ 是下有界内射复形。则 $i_{k*}J^\bullet$ 是 $i_{k*}(F|_{Z_k})$ 的内射消解，伴随映射 $I^\bullet\to i_{k*}J^\bullet$ 延拓单位映射。取整体截面得到 $\Gamma(X,I^\bullet)\to\Gamma(Z_k,J^\bullet)$，这正是 `prop.cohomology-functoriality` 中沿 $i_k$ 的拉回。对 

> 续见 proofs/imp.closed-cover-mayer-vietoris.6.md
