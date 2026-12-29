# Lagrange 中值定理 $\implies$ 导数为零 $\implies$ 常函数
`imp.constant-derivative` · 推出 · strong 边 · 根 `../`

`thm.mvt` Lagrange 中值定理 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 + `def.derivative` 导数 → `cor.constant-iff-zero-derivative` 导数为零 ⟺ 常函数

若 $f$ 为常函数，每个差商都为零，故导数恒为零。

反之，设 $f' = 0$ 在区间 $I$ 上处处成立。任取 $x < y \in I$，由可导性知 $f$ 在 $[x,y]$ 上连续。由 Lagrange 中值定理，存在 $\xi \in (x, y)$ 使

$$f(y) - f(x) = f'(\xi)\,(y - x) = 0$$

故 $f(y) = f(x)$。由 $x, y$ 任意，$f$ 在 $I$ 上是常数。∎

> **结论。**

设 $f:I\to\mathbb R$ 在非退化区间 $I$ 上可导，端点处取区间内的单侧导数。则 $f$ 在 $I$ 上恒为常数，当且仅当对一切 $x \in I$ 有

$$f'(x) = 0$$

区间条件保证 $[x,y]\subseteq I$。若函数取复值，差商的实部和虚部分别是两个分量的差商。导数为零时，两者也趋于零，因而可对实部与虚部分别应用实值结论。
