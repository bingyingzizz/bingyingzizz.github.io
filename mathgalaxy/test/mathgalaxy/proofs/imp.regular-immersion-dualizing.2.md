# Koszul 复形 $\implies$ 正则闭浸入的对偶复形
`imp.regular-immersion-dualizing` · 推出 · strong 边 · 根 `../`

`thm.f-shriek-existence` 紧支撑推前的存在性 + `prop.solid-shriek-laws` 固态紧支撑推前的复合与投影公式 + `prop.koszul-regular-resolution` 正则序列的 Koszul 消解 + `prop.exterior-complementary-perfect-pairing` 互补次数外幂的完美配对 → `prop.regular-immersion-dualizing` 正则闭浸入的对偶复形

**对偶与行列式。** 由 `prop.exterior-complementary-perfect-pairing`，外积配对将 $\operatorname{Hom}_R(\bigwedge^j E,R)$ 识别为 $\bigwedge^{c-j}E\otimes(\det E)^*$。配对与微分的相容性来自微分的分次 Leibniz 法则。因此对偶复形只有第 $c$ 次上同调非零，它是最高项模去 $I$ 的倍数，即 $(\det E)^*\otimes_R A$。而 $E\otimes_R A\to I/I^2$ 把基向量送到生成元的类，是满射。若一个线性组合落在 $I^2$ 中，先从各系数减去 $I$ 中元素使该组合为零。由消解在第 $-1$ 次正合，所得关系来自第二外幂，故其系数全在 

> 续见 proofs/imp.regular-immersion-dualizing.3.md
