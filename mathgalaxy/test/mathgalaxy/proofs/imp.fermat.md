# 导数与局部极值的定义 $\implies$ Fermat 引理
`imp.fermat` · 推出 · strong 边 · 根 `../`

`def.local-extremum` 局部极值 + `def.derivative` 导数 + `def.function-limit-onesided` 单侧极限 + `prop.limit-order-preservation` 极限的保序性 → `thm.fermat` Fermat 引理

设 $x_0$ 是内点局部极大值点（极小同理，把不等号反向）。由定义存在 $\delta > 0$，使 $|x - x_0| < \delta$ 时 $f(x) \le f(x_0)$。必要时缩小 $\delta$，可设这些 $x$ 都在 $f$ 的定义域内。

对 $0 < h < \delta$ 有 $f(x_0 + h) - f(x_0) \le 0$，故差商 $\le 0$；对 $-\delta < h < 0$ 差商的分子 $\le 0$ 而分母 $< 0$，故差商 $\ge 0$。

> 续见 proofs/imp.fermat.2.md
