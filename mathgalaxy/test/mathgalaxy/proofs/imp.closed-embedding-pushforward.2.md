# 逐茎检验正合性，再推前内射消解
`imp.closed-embedding-pushforward` · 推出 · strong 边 · 根 `../`

`prop.stalk-separated` 茎与分离预层 + `def.subspace-topology` 子空间拓扑 + `prop.topos-morphism-point` 点给出的拓扑斯态射 + `prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `prop.sheaf-stalk-iso` 茎判别层同构 + `prop.right-adjoint-injective` 右伴随保持内射对象 + `thm.pushforward-enough-injectives` 足够多内射层 + `def.sheaf-cohomology` 层上同调 → `prop.closed-embedding-pushforward` 闭嵌入的层推前

相交，即使这两个芽在环境余极限中相等。因而 $\varinjlim_{U\ni x}F(U\cap Z)=F_x$。由 `prop.topos-morphism-point`，取茎就是沿点的逆像，而逆像与复合相容，所以逆像不改变茎。于是余单位在 $Z$ 的每个茎上是上述识别，由 `prop.sheaf-stalk-iso` 它是同构。

> 续见 proofs/imp.closed-embedding-pushforward.3.md
