# Rolle 定理 $\implies$ Cauchy 中值定理
`imp.cauchy-mvt` · 推出 · strong 边 · 根 `../`

`thm.rolle` Rolle 中值定理 + `thm.derivative-rules` 求导法则 + `prop.continuous-arithmetic` 连续函数的运算 → `thm.cauchy-mvt` Cauchy 中值定理

记 $A=f(b)-f(a)$、$B=g(b)-g(a)$，令 $h(t)=Ag(t)-Bf(t)$。由连续函数的运算，$h$ 在 $[a,b]$ 上连续；由求导法则，$h$ 在 $(a,b)$ 内可导，且 $h'(t)=Ag'(t)-Bf'(t)$。又 $h(b)-h(a)=AB-BA=0$。由 Rolle 定理，存在内点 $\xi$ 使 $0=h'(\xi)=Ag'(\xi)-Bf'(\xi)$，这就是交叉相乘形式。

> 续见 proofs/imp.cauchy-mvt.2.md
