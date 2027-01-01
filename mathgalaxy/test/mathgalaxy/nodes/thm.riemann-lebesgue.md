# Riemann–Lebesgue 引理　`thm.riemann-lebesgue`
Riemann–Lebesgue 引理：Fourier 系数趋于零
layer 37 · 定理 · Riemann 积分 · 数学分析
[在星图里打开](../#n=thm.riemann-lebesgue)　·　[节点索引](../index.md)

一般结论 · [L¹ 函数的 Riemann–Lebesgue 引理](./thm.riemann-lebesgue-l1.md)

固定可积函数，在频率增大时考察它与复指数的乘积积分。

设 $f$ 在 $[a, b]$ 上 **Riemann 可积**。则

$$\lim_{|\lambda| \to \infty} \int_{a}^{b} f(x)\, e^{i\lambda x}\, \mathrm{d}x = 0 .$$

取 $\lambda$ 和 $-\lambda$ 的指数积分的线性组合，可得正弦与余弦积分都趋于零。当 $a<b$ 时，再取 $\lambda=-2\pi n/(b-a)$ 并除以区间长度，即得 Fourier 系数 $\hat f(n)\to0$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.riemann-lebesgue.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./thm.riemann-lebesgue.5.md)

refs: University of Washington, Riemann-Lebesgue Lemma (2006), Theorem 1, https://sites.math.washington.edu/~morrow/335_17/rl_lemma.pdf

> 说明见 `notes/thm.riemann-lebesgue.md`

引用：`thm.riemann-lebesgue`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
