# Laurent 级数　`def.laurent-series`　·　续页（第 2 页）
[在星图里打开](../#n=def.laurent-series)　·　第 1 页 [nodes/def.laurent-series.md](./def.laurent-series.md)

## 陈述（续）
把幂级数放宽成「两边都有」的级数 —— 非负幂次部分在外圆以内收敛，负幂次部分在内圆以外收敛；内半径为零时，主部刻画中心的孤立奇点或可去性。

设 $0 \le r < R \le +\infty$，环域 $A_{r,R}(a) := \{ z : r < |z - a| < R \}$。形如

$$\sum_{n=-\infty}^{\infty} c_n (z - a)^n = \sum_{n=0}^{\infty} c_n (z - a)^n + \sum_{n=1}^{\infty} c_{-n}\,(z - a)^{-n}$$

且右端两个级数分别在 $A_{r,R}(a)$ 的每个紧子集上一致收敛的级数，称为**以 $a$ 为中心的 Laurent 级数**。右端第一块叫**正则部分**，第二块（负幂次之和）叫**主部**（principal part）。

> 续见 [nodes/def.laurent-series.3.md](./def.laurent-series.3.md)
