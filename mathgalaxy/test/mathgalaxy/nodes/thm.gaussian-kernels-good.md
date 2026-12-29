# Gauss 核是好核　`thm.gaussian-kernels-good`
当 $\delta\downarrow0$ 时，Gauss 核构成一族好核
layer 42 · 定理 · Fourier 分析 · 实变函数
[在星图里打开](../#n=thm.gaussian-kernels-good)　·　[节点索引](../index.md)

对 $\delta>0$ 令 $K_\delta(x)=\delta^{-1/2}e^{-\pi x^2/\delta}$。则

1. 对每个 $\delta>0$：$\displaystyle\int_{\mathbb R}K_\delta(x)\,dx=1$；
2. 对每个 $\delta>0$ 与 $x\in\mathbb R$：$K_\delta(x)>0$；
3. 对每个 $\eta>0$：$\displaystyle\lim_{\delta\downarrow0}\int_{|x|\ge\eta}K_\delta(x)\,dx=0$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.gaussian-kernels-good.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./thm.gaussian-kernels-good.3.md)

refs: E. M. Stein and R. Shakarchi, Fourier Analysis: An Introduction, Ch. 5, Theorem 1.6 and its preceding estimates, p. 139（尾积分的证明改用两个尺度的比较）

引用：`thm.gaussian-kernels-good`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
