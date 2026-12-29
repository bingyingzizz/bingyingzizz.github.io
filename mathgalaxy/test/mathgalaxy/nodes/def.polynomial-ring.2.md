# 多项式环　`def.polynomial-ring`　·　续页（第 2 页）
[在星图里打开](../#n=def.polynomial-ring)　·　第 1 页 [nodes/def.polynomial-ring.md](./def.polynomial-ring.md)

## 陈述（续）
设 $K$ 为域。记 $K[x]$ 为 $K$ 上全体一元多项式的集合。用 $f_i$ 表示一元多项式 $f$ 中 $x^i$ 的系数，缺项的系数取零。设 $f,g\in K[x]$，记 $a_i=f_i$、$b_i=g_i$。对每个 $i\ge0$ 定义

$$(f + g)_i := a_i + b_i, \qquad (fg)_i := \sum_{j=0}^{i} a_j\, b_{i-j}$$

也就是逐项相加、按卷积相乘。所得对象称为 $K$ 上的**多项式环**。

> 续见 [nodes/def.polynomial-ring.3.md](./def.polynomial-ring.3.md)
