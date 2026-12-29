# 积分泛函的有界性判据　`prop.bounded-functional-gives-lq`　·　续页（第 2 页）
[在星图里打开](../#n=prop.bounded-functional-gives-lq)　·　第 1 页 [nodes/prop.bounded-functional-gives-lq.md](./prop.bounded-functional-gives-lq.md)

## 陈述（续）
设 $1 \le p \le \infty$，$q$ 是它的**共轭指数**（$1/p + 1/q = 1$，约定 $p=1$ 时 $q=\infty$、$p=\infty$ 时 $q=1$）。设 $(X,\mathcal M,\mu)$ 是测度空间，$g$ 为复值可测函数，且对**每个支集测度有限的简单函数** $f$（即 $\mu(\{f\ne0\})<\infty$）都有 $fg \in L^{1}$。记

$$M(g) := \sup \left\{ \, \left| \int fg\,d\mu \right| : f \in \Sigma,\ \|f\|_p = 1 \,\right\}$$

这里 $\Sigma$ $=$ 支集测度有限的简单函数全体。上确界在 $[0,+\infty]$ 中取，若没有范数为一的测试函数，约定 $M(g)=0$。若 $M(g) < \infty$，且

- $\{x : g(x) \ne 0\}$ 是 **σ-有限** 的，**或**
- $\mu$ 是**半有限**的，
则 $g \in L^q$，且 $M(g) = \|g\|_q$。

> 续见 [nodes/prop.bounded-functional-gives-lq.3.md](./prop.bounded-functional-gives-lq.3.md)
