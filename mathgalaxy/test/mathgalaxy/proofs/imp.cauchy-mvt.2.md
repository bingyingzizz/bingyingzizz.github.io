# Rolle 定理 $\implies$ Cauchy 中值定理
`imp.cauchy-mvt` · 推出 · strong 边 · 根 `../`

`thm.rolle` Rolle 中值定理 + `thm.derivative-rules` 求导法则 + `prop.continuous-arithmetic` 连续函数的运算 → `thm.cauchy-mvt` Cauchy 中值定理

若 $g'$ 处处非零，则 $B\ne0$，否则对 $g$ 应用 Rolle 定理会得到 $g'$ 的零点。故可同除以 $Bg'(\xi)$，得到比值形式。∎

> **结论。**

设 $a<b$，实值函数 $f,g$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内可导。则存在 $\xi\in(a,b)$ 使

$$(f(b)-f(a))g'(\xi)=(g(b)-g(a))f'(\xi).$$

若 $g'$ 在 $(a,b)$ 上处处非零，则 $g(b)\ne g(a)$，此时可写成

$$\frac{f(b)-f(a)}{g(b)-g(a)}=\frac{f'(\xi)}{g'(\xi)}.$$

取 $g(t)=t$ 时，$h(t)=-(b-a)(f(t)-A(t-a)/(b-a))+Aa$。与 Lagrange 证明中的辅助函数相比，除常数倍外还有常数项。
