# Cauchy 中值定理取 $g(x)=x$ 就是 Lagrange 中值定理
`imp.derived-lagrange-mvt-from-cauchy` · 推出 · strong 边 · 根 `../`

`thm.cauchy-mvt` Cauchy 中值定理 + `def.derivative` 导数 → `thm.mvt` Lagrange 中值定理

在 Cauchy 中值定理中取 $g(x) = x$。它在 $[a,b]$ 上连续，差商恒为一，故在 $(a,b)$ 内 $g^{\prime}(x) = 1$，端点增量为 $g(b)-g(a) = b-a$。定理的交叉相乘形式给出 $\xi\in(a,b)$，使

$$(f(b)-f(a))\,g^{\prime}(\xi) = (g(b)-g(a))\,f^{\prime}(\xi).$$

代入 $g^{\prime}(\xi)=1$ 与 $g(b)-g(a)=b-a$，即得 $f(b)-f(a) = f^{\prime}(\xi)\,(b-a)$。∎

> **结论。**

设 $a < b$，实值函数 $f$ 在 $[a, b]$ 上连续、在 $(a, b)$ 内可导。则存在 $\xi \in (a, b)$ 使

$$f(b) - f(a) = f'(\xi)\,(b - a)$$

等价地 $f'(\xi) = \dfrac{f(b) - f(a)}{b - a}$：**平均变化率必在某点被瞬时变化率取到**。

Cauchy 中值定理为两个函数的增量给出同一个中间点。取 $g(x)=x$ 后只剩 $f$ 的导数，便回到 Lagrange 的结论。
