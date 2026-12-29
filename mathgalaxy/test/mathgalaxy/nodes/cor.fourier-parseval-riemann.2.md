# Riemann 可积函数的 Parseval 等式　`cor.fourier-parseval-riemann`　·　续页（第 2 页）
[在星图里打开](../#n=cor.fourier-parseval-riemann)　·　第 1 页 [nodes/cor.fourier-parseval-riemann.md](./cor.fourier-parseval-riemann.md)

## 陈述（续）
设 $f$ 是圆周 $\mathbb T=\mathbb R/2\pi\mathbb Z$ 上的有界复值函数，其实部与虚部在 $[0,2\pi]$ 上均 Riemann 可积。

Riemann 可积性针对给定的代表元。计算内积和范数时，将这类函数按 Lebesgue 几乎处处相等取商，仍以 $f,g$ 表示其等价类。定义
$$\langle f,g\rangle=\frac1{2\pi}\int_0^{2\pi}f(x)\overline{g(x)}\,dx,\qquad\|f\|=\langle f,f\rangle^{1/2}.$$
对 $k\in\mathbb Z$ 令 $e_k(x)=\exp(ikx)$，$a_k=\langle f,e_k\rangle$。对整数 $N\ge0$，令 $S_Nf=\sum_{|k|\le N}a_ke_k$。

则当 $N\to\infty$ 时 $\|f-S_Nf\|\to0$，且
$$\|f\|^2=\sum_{k\in\mathbb Z}|a_k|^2,$$
右端理解为对 $|k|\le N$ 求和后令 $N\to\infty$ 的极限。

> 续见 [nodes/cor.fourier-parseval-riemann.3.md](./cor.fourier-parseval-riemann.3.md)
