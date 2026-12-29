# 对核取商，再把商空间换成像
`imp.rank-nullity` · 推出 · strong 边 · 根 `../`

`prop.quotient-dimension-vs` 商空间的维数 + `thm.first-iso-vs` 向量空间的第一同构定理 + `prop.isomorphism-dimension` 同构的维数判据 + `prop.kernel-image-vs` 线性映射的核、像与单满射判据 + `def.rank` 秩 + `def.nullity` 零化度 → `thm.rank-nullity` 秩-零化度定理

由 `prop.kernel-image-vs`，核与像都是子空间。把商空间的维数公式用于 $U=\ker T$，有
$$\dim V=\dim\ker T+\dim(V/\ker T).$$
由向量空间第一同构定理，$v+\ker T\mapsto T(v)$ 给出 $V/\ker T$ 与 $\operatorname{im}T$ 的线性同构。由同构的维数判据，两者维数相等。代回上式并按秩与零化度的定义改写即得。

> 线性映射的秩与零化度之和等于定义域的维数。任意维时在选择公理下按基数加法计算。
