# 比较圆盘和配边商的相对链，再读边界映射
`imp.standard-polygon-homology` · 推出 · strong 边 · 根 `../`

`prop.homeomorphism-criteria` 连续双射的同胚判据 + `thm.long-exact-pair` 对的长正合列 + `thm.simplicial-singular-comparison` 单纯同调与奇异同调的比较 + `thm.euler-characteristic` Euler 示性数 + `prop.polygon-surface-orientation` 配边商的局部模型与定向判据 + `thm.sphere-homology` 球面的同调 + `thm.homotopy-invariance` 同伦不变性 → `prop.standard-polygon-homology` 标准配边多边形的同调

**唯一关系。** $G$ 的一循环在每条圈上系数恒定，所以 $H_1(G)=\mathbb Z^m$，且 $H_2(G)=0$。由 `thm.long-exact-pair` 得
$$0\to H_2(X)\to\mathbb Z\xrightarrow{\partial}\mathbb Z^m\to H_1(X)\to0.$$
盘内边两两相消，故 $\partial(1)$ 就是边界词中各字母的指数和。交换子字给零；平方字给 $2(1,\ldots,1)$，而 $(1,\ldots,1)$ 与其余标准基向量 $e_2,\ldots,e_m$ 构成整数基。取核与余核即得所列各群，定向判据由 

> 续见 proofs/imp.standard-polygon-homology.7.md
