# 实数系 ℝ　`def.real`　·　续页（第 2 页）
[在星图里打开](../#n=def.real)　·　第 1 页 [nodes/def.real.md](./def.real.md)

## 陈述（续）
记 $\mathcal{C}$ 为全体**有理 Cauchy 列**，$x\sim y$ 表示两列之差为**零列**，见 `def.cauchy-null`。由 `prop.rational-cauchy-classes`，这是等价关系。令

$$\mathbb{R} := \mathcal{C} / \sim$$

元素是等价类 $[x_n]$。运算**逐项**定义，序用代表元定义：

$$[x_n] + [y_n] := [x_n + y_n], \qquad [x_n] \cdot [y_n] := [x_n y_n]$$

$${}[x_n] > 0 :\iff \exists q \in \mathbb{Q},\ q > 0,\ \exists N,\ \forall n \ge N : x_n \ge q$$

由 `prop.rational-cauchy-operations`，逐项的和与积仍是有理 Cauchy 列，以上规定都与代表元的选择无关。规定 $[y_n]\ge [x_n]$ 表示两类相等或 $[y_n-x_n]>0$。零与一取常数列：

$$0 := [(0,0,0,\ldots)], \qquad 1 := [(1,1,1,\ldots)]$$

最后，$\mathbb{Q}$ 通过**常数列**嵌入 $\mathbb{R}$：

$$q \mapsto [(q, q, q, \ldots)]$$

> 续见 [nodes/def.real.3.md](./def.real.3.md)
