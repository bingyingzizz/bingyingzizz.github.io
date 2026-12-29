# 交换极限/导数与积分　`thm.differentiate-under-integral`　·　续页（第 2 页）
[在星图里打开](../#n=thm.differentiate-under-integral)　·　第 1 页 [nodes/thm.differentiate-under-integral.md](./thm.differentiate-under-integral.md)

## 陈述（续）
设 $(X,\mathcal M,\mu)$ 是测度空间，$f:X\times[a,b]\to\mathbb C$（$-\infty<a<b<\infty$），对每个 $t\in[a,b]$，$f(\cdot,t)$ 都可测且可积。记

$$F(t):=\int_X f(x,t)\,d\mu(x).$$

**(a) 连续性**：固定 $t_0\in[a,b]$。若存在非负 $g\in L^1(\mu)$，且对每个 $t$ 有 $|f(\cdot,t)|\le g$ 几乎处处，同时 $f(x,t)\to f(x,t_0)$ 在 $t\to t_0$ 时对几乎处处的 $x$ 成立，则 $F(t)\to F(t_0)$，即 $F$ 在 $t_0$ 连续（区间与复平面都取通常距离）。

> 续见 [nodes/thm.differentiate-under-integral.3.md](./thm.differentiate-under-integral.3.md)
