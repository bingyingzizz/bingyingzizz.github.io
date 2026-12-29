# Gauss 积分　`prop.gaussian-integral`
Gauss 积分 $\exp(-\pi x^2)$ 在整条实轴上的积分等于 $1$
layer 39 · 命题 · Fourier 分析 · 实变函数
[在星图里打开](../#n=prop.gaussian-integral)　·　[节点索引](../index.md)

$$\int_{\mathbb R}e^{-\pi x^2}\,dx=1 .$$

特别地 $\int_0^\infty e^{-\pi x^2}\,dx=\tfrac12$。

## 它能推出什么 / 谁在用它
- ⇒ [`thm.gaussian-fixed-by-fourier`](../nodes/thm.gaussian-fixed-by-fourier.md) Gauss 函数的 Fourier 自对偶

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.gaussian-integral.2.md)

refs: Keith Conrad, The Gaussian Integral, Second Proof, p. 2, https://kconrad.math.uconn.edu/blurbs/analysis/gaussianintegral.pdf

## 说明
平方后对一条坐标轴作伸缩，把二重积分化为 `prop.gaussian-first-moment` 与 `prop.arctan-half-line-integral`。非负性允许在尚未证明积分有限时使用 Tonelli 定理。

引用：`prop.gaussian-integral`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
