# 逐茎检验正合性，再推前内射消解
`imp.closed-embedding-pushforward` · 推出 · strong 边 · 根 `../`

`prop.stalk-separated` 茎与分离预层 + `def.subspace-topology` 子空间拓扑 + `prop.topos-morphism-point` 点给出的拓扑斯态射 + `prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `prop.sheaf-stalk-iso` 茎判别层同构 + `prop.right-adjoint-injective` 右伴随保持内射对象 + `thm.pushforward-enough-injectives` 足够多内射层 + `def.sheaf-cohomology` 层上同调 → `prop.closed-embedding-pushforward` 闭嵌入的层推前

**上同调。** 由 `thm.pushforward-enough-injectives` 取 $Z$ 上的内射消解 $F\to I^\bullet$。由前段，$i_*F\to i_*I^\bullet$ 是 $X$ 上的内射消解，且 $\Gamma(U,i_*I^\bullet)=\Gamma(U\cap Z,I^\bullet)$。取第 $n$ 次上同调即得所求同构。两侧由同一个复形计算，故同构对 $F$ 自然。
