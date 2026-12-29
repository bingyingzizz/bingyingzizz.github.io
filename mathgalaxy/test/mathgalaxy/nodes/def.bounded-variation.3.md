# 有界变差函数　`def.bounded-variation`　·　续页（第 3 页）
[在星图里打开](../#n=def.bounded-variation)　·　第 1 页 [nodes/def.bounded-variation.md](./def.bounded-variation.md)　·　上一页 [nodes/def.bounded-variation.2.md](./def.bounded-variation.2.md)

## 陈述（续）
设 $F : \mathbb{R} \to \mathbb{C}$。定义它的**全变差函数**

$$T_F(x) := \sup \{ \sum_{j=1}^{n} |F(x_j) - F(x_{j-1})| : n \ge 0, -\infty < x_0 < \cdots < x_n = x \}$$

记 $T_F(+\infty)=\sup_{x\in\mathbb R}T_F(x)$。若此量有限，则称 $F$ 是**有界变差函数**，这类函数组成的空间记为 $BV$。

对有限实数 $a<b$ 和 $F:[a,b]\to\mathbb C$，定义 $\operatorname{Var}_{[a,b]}(F)=\sup\{\sum_{j=1}^n|F(x_j)-F(x_{j-1})|:a=x_0<\cdots<x_n=b\}$。约定 $\operatorname{Var}_{[a,a]}(F)=0$（只含一个点，空增量和为零）。该量有限的函数组成 $BV([a,b])$。区间变差与全变差函数的关系见 `prop.variation-additive`。

> 续见 [nodes/def.bounded-variation.4.md](./def.bounded-variation.4.md)
