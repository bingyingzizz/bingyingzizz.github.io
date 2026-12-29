# 外微分（欧氏开集）　`def.exterior-derivative`　·　续页（第 2 页）
[在星图里打开](../#n=def.exterior-derivative)　·　第 1 页 [nodes/def.exterior-derivative.md](./def.exterior-derivative.md)

## 陈述（续）
设 $U\subseteq\mathbb R^n$ 为开集，$\omega=\sum_I a_I\,\mathrm dx^I$ 是 $U$ 上的 $C^1$ 形式，$I$ 取遍长度为 $k$ 的严格递增多指标。定义 $\omega$ 的**外微分**为下列 $(k+1)$-形式
$$\mathrm d\omega=\sum_I\mathrm da_I\wedge\mathrm dx^I
=\sum_I\sum_{j=1}^n\frac{\partial a_I}{\partial x^j}\,\mathrm dx^j\wedge\mathrm dx^I.$$
当 $k=0$ 时，$\mathrm dx^\emptyset=1$，即取函数的全微分 $\mathrm df=\sum_j\partial_j f\,\mathrm dx^j$。

> 续见 [nodes/def.exterior-derivative.3.md](./def.exterior-derivative.3.md)
