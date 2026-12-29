# 卷积良定　`prop.convolution-well-defined`
Schwartz 函数的卷积积分绝对收敛且两因子可以互换
layer 34 · 命题 · Fourier 分析 · 实变函数
[在星图里打开](../#n=prop.convolution-well-defined)　·　[节点索引](../index.md)

设 $f,g\in\mathcal S(\mathbb R)$，$x\in\mathbb R$。则

1. $t\mapsto f(t)g(x-t)$ Lebesgue 可积，且 $|(f*g)(x)|\le\|g\|_\infty\|f\|_1$；
2. $\displaystyle (f*g)(x)=\int_{\mathbb R}f(x-s)\,g(s)\,ds$。

## 它能推出什么 / 谁在用它
- ⇒ [`cor.approximate-identity-schwartz`](../nodes/cor.approximate-identity-schwartz.md) Gauss 核卷积的一致逼近

- …另有出边，续页见 [第 5 页](./prop.convolution-well-defined.5.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.convolution-well-defined.2.md)

refs: E. M. Stein and R. Shakarchi, Fourier Analysis: An Introduction, Ch. 5, p. 140 and Proposition 1.11(ii), pp. 142–143（绝对收敛与交换律，范数界由取绝对值得到）

引用：`prop.convolution-well-defined`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
