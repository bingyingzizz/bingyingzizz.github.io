# Rolle 定理 $\implies$ Lagrange 中值定理
`imp.mvt` · 推出 · strong 边 · 根 `../`

`thm.rolle` Rolle 中值定理 + `prop.continuous-arithmetic` 连续函数的运算 + `thm.derivative-rules` 求导法则 + `def.derivative` 导数 → `thm.mvt` Lagrange 中值定理

故 $g(a) = g(b)$。由 Rolle 定理，存在 $\xi \in (a, b)$ 使 $g'(\xi) = 0$，即

$$f'(\xi) = \frac{f(b) - f(a)}{b - a}$$

整理即得 $f(b) - f(a) = f'(\xi)(b - a)$。∎

> **结论。**

设 $a < b$，实值函数 $f$ 在 $[a, b]$ 上连续、在 $(a, b)$ 内可导。则存在 $\xi \in (a, b)$ 使

$$f(b) - f(a) = f'(\xi)\,(b - a)$$

等价地 $f'(\xi) = \dfrac{f(b) - f(a)}{b - a}$：**平均变化率必在某点被瞬时变化率取到**。

减去割线的增量后，两端等值，问题化为 Rolle 定理。Cauchy 中值定理的证明也构造了两端等值的辅助函数。
