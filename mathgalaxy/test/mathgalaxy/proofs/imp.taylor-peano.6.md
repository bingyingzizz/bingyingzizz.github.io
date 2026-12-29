# L'Hôpital 法则 $\implies$ Peano 余项
`imp.taylor-peano` · 推出 · strong 边 · 根 `../`

`thm.lhopital` L'Hôpital 法则 + `def.derivative` 导数 + `def.higher-derivative` 高阶导数与 C^k + `thm.derivative-rules` 求导法则 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 + `def.factorial` 阶乘 → `prop.taylor-peano` Taylor 公式（Peano 余项）

非零。分别从左右两侧用 L’Hôpital 法则，由 $R^{(k+1)}/D^{(k+1)}\to0$ 得 $R^{(k)}/D^{(k)}\to0$。逐次倒推即得所求。

> **结论。**

设整数 $n\ge1$，实值函数 $f$ 在 $x_0$ 的邻域内有 $n-1$ 阶导数，且 $f^{(n-1)}$ 在 $x_0$ 处可导，则当 $x \to x_0$ 时

$$f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}\,(x - x_0)^{k} + o\bigl( (x - x_0)^{n} \bigr)$$

这里 $o\bigl((x-x_0)^n\bigr)$ 表示除以 $(x-x_0)^n$ 后随 $x\to x_0$ 趋于零的函数，即余项关于 $(x - x_0)^{n}$ 是**高阶无穷小**。

最高阶导数只需在展开点存在，无须在邻域内存在或连续。
