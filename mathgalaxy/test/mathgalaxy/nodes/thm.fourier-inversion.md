# Fourier 反演公式　`thm.fourier-inversion`
Schwartz 函数的 Fourier 反演公式
layer 44 · 定理 · Fourier 分析 · 实变函数
[在星图里打开](../#n=thm.fourier-inversion)　·　[节点索引](../index.md)

设 $f\in\mathcal S(\mathbb R)$。则对一切 $x\in\mathbb R$，

$$f(x)=\int_{\mathbb R}\hat f(\xi)\,e^{2\pi ix\xi}\,d\xi,$$

右边的积分绝对收敛（$\hat f\in\mathcal S(\mathbb R)$，见 `thm.fourier-transform-schwartz-to-schwartz`）。

## 它能推出什么 / 谁在用它
- ⇒ [`cor.fourier-transform-automorphism-schwartz`](../nodes/cor.fourier-transform-automorphism-schwartz.md) Fourier 变换是 Schwartz 空间的自同构

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.fourier-inversion.2.md)

refs: E. M. Stein and R. Shakarchi, Fourier Analysis: An Introduction, Ch. 5, Theorem 1.9, p. 141

引用：`thm.fourier-inversion`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
