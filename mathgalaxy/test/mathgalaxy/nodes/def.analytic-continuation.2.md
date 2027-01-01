# 解析延拓　`def.analytic-continuation`　·　续页（第 2 页）
[在星图里打开](../#n=def.analytic-continuation)　·　第 1 页 [nodes/def.analytic-continuation.md](./def.analytic-continuation.md)

## 陈述（续）
设 $U\subseteq V$ 是区域，$f$ 在 $U$ 上全纯。若 $F$ 在 $V$ 上全纯且 $F|_U=f$，称 $F$ 为 $f$ 到 $V$ 的**单值解析延拓**。

沿路径的延拓以 `def.analytic-function-element` 为代表，用 `def.holomorphic-germ` 比较一点处的局部等价类。

沿连续路径 $\gamma:[0,1]\to\mathbb C$ 的**解析延拓链**是一族函数元素 $(f_t,D_t)$。每个 $D_t$ 以 $\gamma(t)$ 为圆心，并且对每个 $t$，当 $s$ 充分接近 $t$ 时，$\gamma(s)\in D_t$ 且 $f_s=f_t$ 在 $D_s\cap D_t$ 上成立。若 $\gamma(0)$ 处给定的一个芽就是 $f_0$ 在该点的芽，称此芽**可沿 $\gamma$ 解析延拓**，并称它为**起始芽**、$f_1$ 在 $\gamma(1)$ 处的芽为这条链给出的**终点芽**。

> 续见 [nodes/def.analytic-continuation.3.md](./def.analytic-continuation.3.md)
