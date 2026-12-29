# Gauss 函数的 Fourier 自对偶　`thm.gaussian-fixed-by-fourier`
Gauss 函数 $\exp(-\pi x^2)$ 的 Fourier 变换等于它自己
layer 40 · 定理 · Fourier 分析 · 实变函数
[在星图里打开](../#n=thm.gaussian-fixed-by-fourier)　·　[节点索引](../index.md)

设 $f(x)=e^{-\pi x^2}$。则 $f\in\mathcal S(\mathbb R)$ 且对一切 $\xi\in\mathbb R$，

$$\hat f(\xi)=e^{-\pi\xi^2}=f(\xi),$$

其中 $\hat f$ 取 `def.fourier-transform-schwartz` 的归一化 $\hat f(\xi)=\int f(x)e^{-2\pi ix\xi}dx$。

## 它能推出什么 / 谁在用它
- ⇒ [`cor.gaussian-kernel-fourier`](../nodes/cor.gaussian-kernel-fourier.md) Gauss 核的 Fourier 变换

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.gaussian-fixed-by-fourier.2.md)

refs: E. M. Stein and R. Shakarchi, Fourier Analysis: An Introduction, Ch. 5, Theorem 1.4, pp. 138–139

引用：`thm.gaussian-fixed-by-fourier`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
