# 函数的点态卷积　`def.convolution-pointwise`
函数的点态卷积
layer 26 · 定义 · Fourier 分析 · 实变函数+数学分析
[在星图里打开](../#n=def.convolution-pointwise)　·　[节点索引](../index.md)

特例 · [Schwartz 函数的卷积](./def.convolution.md)

设 $f,g:\mathbb R\to\mathbb C$ 为 Lebesgue 可测函数。对固定 $x\in\mathbb R$，当 $t\mapsto f(t)g(x-t)$ 绝对可积时，定义它们在该点的卷积为

$$(f*g)(x)=\int_{\mathbb R}f(t)g(x-t)\,dt.$$

这是 Lebesgue 积分；若被积函数不绝对可积，则这个定义不提供该点的值。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.convolution-pointwise.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.convolution-pointwise.3.md)

refs: E. M. Stein and R. Shakarchi, Fourier Analysis: An Introduction, Ch. 5, formula (7), p. 139 and Proposition 1.11(ii), pp. 142–143 (Schwartz case; the formula applies whenever its integral is absolutely convergent)

> 说明见 `notes/def.convolution-pointwise.md`

引用：`def.convolution-pointwise`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
