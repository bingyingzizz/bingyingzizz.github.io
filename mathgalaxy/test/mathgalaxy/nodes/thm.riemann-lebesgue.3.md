# Riemann–Lebesgue 引理　`thm.riemann-lebesgue`　·　续页（第 3 页）
[在星图里打开](../#n=thm.riemann-lebesgue)　·　第 1 页 [nodes/thm.riemann-lebesgue.md](./thm.riemann-lebesgue.md)　·　上一页 [nodes/thm.riemann-lebesgue.2.md](./thm.riemann-lebesgue.2.md)

## 陈述（续）
固定可积函数，在频率增大时考察它与复指数的乘积积分。

设 $f$ 在 $[a, b]$ 上 **Riemann 可积**。则

$$\lim_{|\lambda| \to \infty} \int_{a}^{b} f(x)\, e^{i\lambda x}\, \mathrm{d}x = 0 .$$

取 $\lambda$ 和 $-\lambda$ 的指数积分的线性组合，可得正弦与余弦积分都趋于零。当 $a<b$ 时，再取 $\lambda=-2\pi n/(b-a)$ 并除以区间长度，即得 Fourier 系数 $\hat f(n)\to0$。

> 续见 [nodes/thm.riemann-lebesgue.4.md](./thm.riemann-lebesgue.4.md)
