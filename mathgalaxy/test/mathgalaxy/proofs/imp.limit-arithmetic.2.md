# 用 $\varepsilon$ 分配与尾段有界性估计误差
`imp.limit-arithmetic` · 推出 · strong 边 · 根 `../`

`def.function-limit` 函数极限 + `def.sequence-limit` 数列极限 + `thm.triangle` 三角不等式 + `prop.abs-properties` 绝对值的运算性质 → `prop.limit-arithmetic` 极限的四则运算与绝对值

**(ii) 乘法。** 在极限定义中取误差 $1$，得到 $\delta_0>0$。在相应去心邻域内，$|f(x)|\le|A|+|f(x)-A|<|A|+1=:M$。于是

$$|f(x)g(x) - AB| \le |f(x)|\,|g(x) - B| + |B|\,|f(x) - A| \le M\,|g(x) - B| + |B|\,|f(x) - A|$$

对 $g$ 取误差 $\varepsilon/(2M)$，对 $f$ 取误差 $\varepsilon/(2(1+|B|))$。将所得两个半径与 $\delta_0$ 一起取最小，右边的和便小于 $\varepsilon$，即使 $B=0$ 也适用。一个因子取常函数便得数乘法则，特别地可取相反数，再用加法即得减法。

**(iii) 倒数。** 由 $B \ne 0$，取 $\delta_0$ 使 $0 < |x - x_0| < \delta_0$ 时 $|g(x) - B| < |B| / 2$，于是 $|g(x)| > |B| / 2$，从而

> 续见 proofs/imp.limit-arithmetic.3.md
