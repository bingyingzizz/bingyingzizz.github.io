# Gauss 核的 Fourier 变换　`cor.gaussian-kernel-fourier`
Gauss 核 $K_\delta$ 的 Fourier 变换是 $\exp(-\pi\delta\xi^2)$
layer 41 · 推论 · Fourier 分析 · 实变函数
[在星图里打开](../#n=cor.gaussian-kernel-fourier)　·　[节点索引](../index.md)

对 $\delta>0$，令 $K_\delta(x)=\delta^{-1/2}e^{-\pi x^2/\delta}$（$K_\delta\in\mathcal S(\mathbb R)$）。则

$$\widehat{K_\delta}(\xi)=e^{-\pi\delta\xi^2},\qquad \xi\in\mathbb R .$$

## 它能推出什么 / 谁在用它
- ⇒ [`thm.gaussian-kernels-good`](../nodes/thm.gaussian-kernels-good.md) Gauss 核是好核
- ⇒ [`prop.fourier-gaussian-regularization`](../nodes/prop.fourier-gaussian-regularization.md) Gauss 卷积的频率积分公式

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./cor.gaussian-kernel-fourier.2.md)

refs: E. M. Stein and R. Shakarchi, Fourier Analysis: An Introduction, Ch. 5, Corollary 1.5, p. 139

引用：`cor.gaussian-kernel-fourier`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
