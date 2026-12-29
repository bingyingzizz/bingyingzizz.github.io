# 对差分不等式相消求和
`imp.stolz-cesaro` · 推出 · strong 边 · 根 `../`

`def.sequence-limit` 数列极限 + `prop.limit-arithmetic` 极限的四则运算与保序性 → `thm.stolz-cesaro` Stolz–Cesàro 定理

- $L$ 有限：对 $\varepsilon>0$ 取 $N$，使 $k\ge N$ 时可用 $\alpha=L-\varepsilon$、$\beta=L+\varepsilon$。于是 $n\ge N$ 时 $|x_n/y_n-L|\le\varepsilon$，故 $x_n/y_n\to L$。
- $L=+\infty$：对任意实数 $M$ 取 $N$，使 $k\ge N$ 时下界 $\alpha=M+1$ 成立。于是 $n\ge N$ 时 $x_n/y_n\ge M+1>M$。
- $L=-\infty$：把 $x_n$ 换成 $-x_n$，化为上一情形。

**$*/\infty$ 型。** 固定 $n=N$，并取 $m$ 充分大使 $y_m>0$。将 (1) 除以 $y_m$ 并移项，

$$\alpha\Bigl(1-\frac{y_N}{y_m}\Bigr)+\frac{x_N}{y_m}\le\frac{x_m}{y_m}\le\beta\Bigl(1-\frac{y_N}{y_m}\Bigr)+\frac{x_N}{y_m}.$$

$x_N,y_N$ 固定而 $y_m\to+\infty$，故 $1/y_m\to0$，左右两端分别趋于 $\alpha$ 与 $\beta$。

> 续见 proofs/imp.stolz-cesaro.3.md
