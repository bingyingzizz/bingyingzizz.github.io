# Schwartz 函数的卷积仍是 Schwartz 函数　`prop.convolution-schwartz-closed`
f 与 g 属于 Schwartz 空间蕴含卷积光滑、求导落在任一因子上、且仍是 Schwartz 函数
layer 35 · 命题 · Fourier 分析 · 实变函数
[在星图里打开](../#n=prop.convolution-schwartz-closed)　·　[节点索引](../index.md)

所属主题 · [Schwartz 函数的卷积](./def.convolution.md)

设 $f,g\in\mathcal S(\mathbb R)$。则 $f*g\in C^\infty(\mathbb R;\mathbb C)$，对一切 $n\in\mathbb N_0$

$$(f*g)^{(n)}=f^{(n)}*g=f*g^{(n)},$$

并且 $f*g\in\mathcal S(\mathbb R)$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.convolution-schwartz-closed.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.convolution-schwartz-closed.4.md)

refs: E. M. Stein and R. Shakarchi, Fourier Analysis: An Introduction, Ch. 5, Proposition 1.11(i)–(ii), pp. 142–143（这里另写出各阶导数公式）

## 说明
卷积的交换性 $f*g=g*f$ 就是 `prop.convolution-well-defined`(2)；这里不重复。

引用：`prop.convolution-schwartz-closed`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
