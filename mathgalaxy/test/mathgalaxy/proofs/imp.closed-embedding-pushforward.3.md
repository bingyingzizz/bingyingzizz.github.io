# 逐茎检验正合性，再推前内射消解
`imp.closed-embedding-pushforward` · 推出 · strong 边 · 根 `../`

`prop.stalk-separated` 茎与分离预层 + `def.subspace-topology` 子空间拓扑 + `prop.topos-morphism-point` 点给出的拓扑斯态射 + `prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `prop.sheaf-stalk-iso` 茎判别层同构 + `prop.right-adjoint-injective` 右伴随保持内射对象 + `thm.pushforward-enough-injectives` 足够多内射层 + `def.sheaf-cohomology` 层上同调 → `prop.closed-embedding-pushforward` 闭嵌入的层推前

**正合与内射。** 由 `prop.topos-morphism-abelian-adjunction`，取茎正合。若一个阿贝尔层复形在每点的茎正合，则它的上同调层各茎为零，由 `prop.sheaf-stalk-iso` 上同调层为零，复形正合。给定 $Z$ 上的短正合列，推前后的茎在 $Z$ 上是原来的茎列，在 $Z$ 外为零，故推前仍正合。又 $i^{-1}$ 正合且左伴随于 $i_*$，由 `prop.right-adjoint-injective`，$i_*$ 保持内射对象。

> 续见 proofs/imp.closed-embedding-pushforward.4.md
