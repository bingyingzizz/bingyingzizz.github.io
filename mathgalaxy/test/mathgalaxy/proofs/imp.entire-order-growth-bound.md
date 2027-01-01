# 由阶的上极限定义推出增长界及其逆命题
`imp.entire-order-growth-bound` · 推出 · strong 边 · 根 `../`

`def.entire-order` 整函数的阶与型 → `prop.entire-order-growth-bound` 整函数阶的增长界刻画

设 $\rho<\infty$ 且 $s>\rho$。由 `def.entire-order` 的上极限定义，存在 $r_0>1$，使 $r\ge r_0$ 时 $\log^{+}\log^{+}M(r)<s\log r$。若 $\log^{+}M(r)\le1$，则 $\log^{+}M(r)\le r^s$；否则 $\log\log^{+}M(r)<s\log r$，取指数仍得到 $\log^{+}M(r)<r^s$。

反之，设 $r\ge r_1>1$ 时 $\log^{+}M(r)\le Cr^s$。由 $\log^{+}$ 的单调性，$\log^{+}\log^{+}M(r)\le\max(0,\log C+s\log r)$。除以 $\log r$ 再令 $r\to\infty$，右端趋于 $s$；取上极限得 $\rho\le s$。

令 $S$ 为允许此类增长界的正指数集合。第一部分（取 $C=1$）说明当 $\rho<\infty$ 时 $(\rho,\infty)\subset S$；第二部分说明 $S\subset[\rho,\infty)$，从而 $\inf S=\rho$。若 $\rho=\infty$，第二部分说明 $S$ 为空；反之若 $S$ 为空，第一部分排除有限阶，故按约定结论仍成立。
