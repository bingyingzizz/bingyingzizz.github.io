# Gauss 核卷积的一致逼近　`cor.approximate-identity-schwartz`
Schwartz 函数与 Gauss 核的卷积在整条实轴上一致收敛到该函数
layer 44 · 推论 · Fourier 分析 · 实变函数
[在星图里打开](../#n=cor.approximate-identity-schwartz)　·　[节点索引](../index.md)

一般结论 · [Gauss 核对有界一致连续函数的一致逼近](./thm.gaussian-approximate-identity-uniform.md)

设 $f\in\mathcal S(\mathbb R)$（复值）。对 $\delta>0$ 令 $K_\delta(x)=\delta^{-1/2}e^{-\pi x^2/\delta}$。则

$$\lim_{\delta\downarrow0}\ \sup_{x\in\mathbb R}\bigl|(f*K_\delta)(x)-f(x)\bigr|=0 .$$

## 它能推出什么 / 谁在用它
- ⇒ [`thm.fourier-inversion`](../nodes/thm.fourier-inversion.md) Fourier 反演公式

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./cor.approximate-identity-schwartz.2.md)

refs: E. M. Stein and R. Shakarchi, Fourier Analysis: An Introduction, Ch. 5, Corollary 1.7, p. 140

引用：`cor.approximate-identity-schwartz`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
