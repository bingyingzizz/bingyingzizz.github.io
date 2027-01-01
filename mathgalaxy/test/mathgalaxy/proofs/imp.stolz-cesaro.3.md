# 对差分不等式相消求和
`imp.stolz-cesaro` · 推出 · strong 边 · 根 `../`

`def.sequence-limit` 数列极限 + `prop.limit-arithmetic` 极限的四则运算与绝对值 + `prop.limit-order-preservation` 极限的保序性 → `thm.stolz-cesaro` Stolz–Cesàro 定理

$x_N,y_N$ 固定而 $y_m\to+\infty$，故 $1/y_m\to0$，左右两端分别趋于 $\alpha$ 与 $\beta$。

- $L$ 有限：对 $\varepsilon>0$ 取 $\alpha=L-\varepsilon$、$\beta=L+\varepsilon$ 及相应的 $N$。当 $m$ 充分大时，左端大于 $L-2\varepsilon$，右端小于 $L+2\varepsilon$，故 $|x_m/y_m-L|<2\varepsilon$。
- $L=+\infty$：对任意实数 $M$ 取 $\alpha=M+1$ 及相应的 $N$，只用左侧不等式。当 $m$ 充分大时左端大于 $M$，故 $x_m/y_m>M$。
- $L=-\infty$：把 $x_n$ 换成 $-x_n$。$\blacksquare$
