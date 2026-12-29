# 逐茎检验正合性，再推前内射消解
`imp.closed-embedding-pushforward` · 推出 · strong 边 · 根 `../`

`prop.stalk-separated` 茎与分离预层 + `def.subspace-topology` 子空间拓扑 + `prop.topos-morphism-point` 点给出的拓扑斯态射 + `prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `prop.sheaf-stalk-iso` 茎判别层同构 + `prop.right-adjoint-injective` 右伴随保持内射对象 + `thm.pushforward-enough-injectives` 足够多内射层 + `def.sheaf-cohomology` 层上同调 → `prop.closed-embedding-pushforward` 闭嵌入的层推前

**茎。** 对开集 $U\subseteq X$ 有 $(i_*F)(U)=F(U\cap Z)$。以下按 `prop.stalk-separated` 用开邻域的余极限计算茎。若 $x\notin Z$，则 $X\setminus Z$ 是 $x$ 的开邻域，含于其中的开集都与 $Z$ 不相交，$i_*F$ 在其上取值 $F(\emptyset)=0$，故茎为零。若 $x\in Z$，按子空间拓扑，每个相对开邻域都是 $U\cap Z$。若两个代表在某个相对开邻域相等，把两个环境开邻域和表示该相对开邻域的环境开集

> 续见 proofs/imp.closed-embedding-pushforward.2.md
