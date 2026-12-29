# Dirichlet 核与 Fourier 部分和的误差公式　`prop.dirichlet-kernel-partial-sum`　·　续页（第 2 页）
[在星图里打开](../#n=prop.dirichlet-kernel-partial-sum)　·　第 1 页 [nodes/prop.dirichlet-kernel-partial-sum.md](./prop.dirichlet-kernel-partial-sum.md)

## 陈述（续）
设 $f$ 为 $2\pi$ 周期函数，在一周期上 Riemann 可积。对非负整数 $N$ 令
$$D_N(t)=\sum_{|k|\le N}e^{ikt}=\frac{\sin((N+\tfrac12)t)}{\sin(t/2)},$$
其中分母为零处按有限和取值 $2N+1$。它在一周期上的平均为 $1$。令 $a_k=(2\pi)^{-1}\int_0^{2\pi}f(s)e^{-iks}\,ds$，$S_Nf(x)=\sum_{|k|\le N}a_ke^{ikx}$，则
$$S_Nf(x)-f(x)=\frac1{2\pi}\int_{-\pi}^{\pi}\bigl(f(x-t)-f(x)\bigr)D_N(t)\,dt.$$

> 续见 [nodes/prop.dirichlet-kernel-partial-sum.3.md](./prop.dirichlet-kernel-partial-sum.3.md)
