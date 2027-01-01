# 部分和公式 + Bernoulli $\implies$ 几何级数
`imp.geometric-series` · 推出 · strong 边 · 根 `../`

`def.series` 级数收敛 + `thm.bernoulli` Bernoulli 不等式 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 + `prop.complex-field` 复数域与模的乘法性 + `prop.complex-triangle` 模长的三角不等式 → `thm.geometric-series` 几何级数

$$\left|s_N-\frac{1}{1-q}\right|=\frac{|q|^{N+1}}{|1-q|}\longrightarrow0.$$

故按 `def.series` 中复级数的定义，所求级数收敛到 $1/(1-q)$。

**$|q| \ge 1$。** 若部分和收敛到 $s\in\mathbb C$，则对 $n\ge1$，由 `prop.complex-triangle`，

$$|q^n|=|s_n-s_{n-1}|\le |s_n-s|+|s_{n-1}-s|\longrightarrow0,$$

与 $|q^n|=|q|^n\ge1$ 矛盾，故发散。∎
