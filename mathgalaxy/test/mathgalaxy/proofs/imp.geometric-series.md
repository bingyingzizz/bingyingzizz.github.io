# 部分和公式 + Bernoulli $\implies$ 几何级数
`imp.geometric-series` · 推出 · strong 边 · 根 `../`

`def.series` 级数收敛 + `thm.bernoulli` Bernoulli 不等式 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 + `prop.complex-field` 复数域与模的乘法性 + `prop.complex-triangle` 模长的三角不等式 → `thm.geometric-series` 几何级数

**$|q| < 1$。** 若 $q = 0$，则 $s_N = 1$ 对一切 $N$ 成立，收敛到 $1$；下面设 $q \ne 0$（此时 $q \ne 1$ 自动成立）。部分和

$$s_N = \sum_{n=0}^{N} q^{n} = \frac{1 - q^{N+1}}{1 - q}.$$

由 `prop.complex-field` 中模的乘法性，$|q^N|=|q|^N$。要证 $q^{N} \to 0$。写 $1/|q| = 1 + h$（$h > 0$）。由 Bernoulli，$(1 + h)^{N} \ge 1 + Nh$，故

$$|q|^{N} \le \frac{1}{1 + Nh} \le \frac{1}{Nh}.$$

给定 $\varepsilon > 0$，由 `cor.archimedean-epsilon` 取 $N$ 使 $1/(Nh) < \varepsilon$。因 $1-q\ne0$，由部分和恒等式与模的乘法性，

> 续见 proofs/imp.geometric-series.2.md
