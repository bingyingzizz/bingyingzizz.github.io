# 积分号下求导　`thm.differentiate-under-integral`　·　续页（第 2 页）
[在星图里打开](../#n=thm.differentiate-under-integral)　·　第 1 页 [nodes/thm.differentiate-under-integral.md](./thm.differentiate-under-integral.md)

## 陈述（续）
设 $(X,\mathcal M,\mu)$ 是测度空间，$f:X\times[a,b]\to\mathbb C$（$-\infty<a<b<\infty$），对每个 $t\in[a,b]$，$f(\cdot,t)$ 都可测且可积。记

$$F(t):=\int_X f(x,t)\,d\mu(x).$$

若存在同一个可测零集 $N$ 和非负函数 $g\in L^1(\mu)$，使对所有 $x\in X\setminus N$，函数 $t\mapsto f(x,t)$ 在整个 $[a,b]$ 上可导，且对所有 $t\in[a,b]$ 有 $|\partial_t f(x,t)|\le g(x)$，则 $F$ 可微，且

$$F'(t)=\int_X\partial_t f(x,t)\,d\mu(x),$$

其中偏导数在 $N$ 上统一补零。本命题中的参数导数指以下有限复数极限：对参数函数 $G:[a,b]\to\mathbb C$（取 $G=F$ 或 $G(t)=f(x,t)$），
$$G'(t)=\lim_{\substack{h\to 0,\ h\ne0\\ t+h\in[a,b]}}\frac{G(t+h)-G(t)}{h}.$$

在内点这就是通常的导数；两个端点都只让 $t+h$ 从区间内趋近。

> 续见 [nodes/thm.differentiate-under-integral.3.md](./thm.differentiate-under-integral.3.md)
