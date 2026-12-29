# 递增函数的导数积分不等式　`prop.monotone-integral-derivative`
$\int_{a}^{b} F' \le F(b) - F(a)$
layer 41 · 命题 · 有界变差与绝对连续 · 实变函数+数学分析
[在星图里打开](../#n=prop.monotone-integral-derivative)　·　[节点索引](../index.md)

设 $F:\mathbb R\to\mathbb R$ 递增，$a<b$，则原函数满足

$$\int_a^b F' \le F(b) - F(a)$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.monotone-integral-derivative.2.md)

refs: Folland, Real Analysis, 2nd ed., §3.5, Exercise 33, p. 108

## 说明
这里的端点值取自 $F$ 本身，不必换成 $G$ 的端点值。取 $F=\mathbf1_{[0,\infty)}$ 和 $[a,b]=[-1,1]$，则左边为零，右边为一。绝对连续条件下的等式见 `thm.ftc-lebesgue`。

引用：`prop.monotone-integral-derivative`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
