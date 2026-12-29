# 卷积的 Fourier 变换是变换之积　`thm.fourier-transform-convolution`
f 与 g 的卷积的 Fourier 变换等于 f 的变换乘以 g 的变换
layer 37 · 定理 · Fourier 分析 · 实变函数
[在星图里打开](../#n=thm.fourier-transform-convolution)　·　[节点索引](../index.md)

设 $f,g\in\mathcal S(\mathbb R)$。则对一切 $\xi\in\mathbb R$，

$$\widehat{f*g}(\xi)=\hat f(\xi)\,\hat g(\xi).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.fourier-transform-convolution.2.md)

refs: E. M. Stein and R. Shakarchi, Fourier Analysis: An Introduction, Ch. 5, Proposition 1.11(iii), pp. 142–143

## 说明
直接证明使用 Fubini 定理和平移公式。另一种证明从 Fourier 反演出发，先求出乘积的逆变换。

引用：`thm.fourier-transform-convolution`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
