# 导数与局部极值的定义 $\implies$ Fermat 引理
`imp.fermat` · 推出 · strong 边 · 根 `../`

`def.local-extremum` 局部极值 + `def.derivative` 导数 + `def.function-limit-onesided` 单侧极限 + `prop.limit-order-preservation` 极限的保序性 → `thm.fermat` Fermat 引理

$f$ 在 $x_0$ 可导，所以差商的两个单侧极限都存在且等于 $f'(x_0)$。由极限的保序性，

$$f'(x_0)=\lim_{h \to 0^{+}} \frac{f(x_0 + h) - f(x_0)}{h} \le 0, \qquad f'(x_0)=\lim_{h \to 0^{-}} \frac{f(x_0 + h) - f(x_0)}{h} \ge 0.$$

故 $f'(x_0) = 0$。∎

> **结论。**

设实值函数 $f$ 在 $x_0$ 的某个邻域上有定义、在 $x_0$ 处可导，且 $x_0$ 是 $f$ 的局部极值点。则

$$f'(x_0) = 0$$

内点条件使 $h$ 可以取正负两侧。若 $x_0$ 是端点，只有一侧的差商，结论可以不成立，例如 $f(x)=x$ 在 $[0,1]$ 的端点。
