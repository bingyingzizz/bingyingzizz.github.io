# Wallis 乘积公式　`thm.wallis-product`
Wallis 乘积公式
layer 37 · 定理 · 微分中值定理与 Taylor · 数学分析
[在星图里打开](../#n=thm.wallis-product)　·　[节点索引](../index.md)

对正整数 $n$，置 $c_n=(2n)!/(4^n(n!)^2)$。则
$$\lim_{n\to\infty}nc_n^2=\frac{1}{\pi}.$$
等价地，Wallis 乘积满足
$$\lim_{n\to\infty}\prod_{k=1}^n\frac{(2k)^2}{(2k-1)(2k+1)}=\frac{\pi}{2}.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.wallis-product.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./thm.wallis-product.5.md)

refs: A. Grigor’yan, Stirling formula and Gauss integral by using Wallis product (2014), §1, Theorem 1, Eqs. (1)–(2), pp. 1–3（原文在 [0,π] 积分；此处等价地取前半段）, https://www.math.uni-bielefeld.de/~grigor/extra.pdf

## 说明
有限乘积等于 $1/((2n+1)c_n^2)$，所以这两种极限表达等价。在 `thm.stirling-with-remainder` 的证明中，第一种形式用于确定渐近常数。

引用：`thm.wallis-product`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
