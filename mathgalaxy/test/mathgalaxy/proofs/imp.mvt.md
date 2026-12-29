# Rolle 定理 $\implies$ Lagrange 中值定理
`imp.mvt` · 推出 · strong 边 · 根 `../`

`thm.rolle` Rolle 中值定理 + `prop.continuous-arithmetic` 连续函数的运算 + `thm.derivative-rules` 求导法则 + `def.derivative` 导数 → `thm.mvt` Lagrange 中值定理

令

$$g(x) := f(x) - \frac{f(b) - f(a)}{b - a}\,(x - a)$$

即从 $f$ 减去端点连线相对左端点的高度增量。由连续函数的运算，$g$ 在 $[a,b]$ 上连续。函数 $x\mapsto x-a$ 的差商恒为一，由求导法则，$g$ 在 $(a,b)$ 内可导，且 $g'(x)=f'(x)-(f(b)-f(a))/(b-a)$。又有

$$g(a) = f(a), \qquad g(b) = f(b) - (f(b) - f(a)) = f(a)$$

> 续见 proofs/imp.mvt.2.md
