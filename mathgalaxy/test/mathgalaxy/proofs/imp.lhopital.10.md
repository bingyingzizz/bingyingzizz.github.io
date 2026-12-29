# Cauchy 中值定理 $\implies$ L'Hôpital 法则
`imp.lhopital` · 推出 · strong 边 · 根 `../`

`thm.cauchy-mvt` Cauchy 中值定理 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 + `def.function-limit-onesided` 单侧极限 → `thm.lhopital` L'Hôpital 法则

一论证。∎

> **结论。**

设 $x_0\in\mathbb R$，在 $x_0$ 的某个单侧去心邻域中，实值函数 $f,g$ 可导且 $g'$ 处处非零。以下极限均从这一侧取。若 $f,g$ 均趋于零，或 $|g|$ 趋于正无穷，且导数之比的极限 $L$ 存在（允许正负无穷），则

$$\lim_{x\to x_0}\frac{f(x)}{g(x)}=L=\lim_{x\to x_0}\frac{f'(x)}{g'(x)}.$$

两侧分别满足条件且所得极限相同，就得到双侧结论。

在无穷比无穷的情形，中值点未必随 $x$ 趋于 $x_0$。必须先在整个单侧小区间内控制导数比，再固定其中的 $y$。
