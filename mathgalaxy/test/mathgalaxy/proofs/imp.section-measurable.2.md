# 由矩形生成积 $\sigma$ 代数，再对原像取截口
`imp.section-measurable` · 推出 · strong 边 · 根 `../`

`def.section` 截口 + `prop.product-sigma-generated` 可数积的生成集 + `def.measurable-function` 可测函数 → `prop.section-measurable` 截口可测

**(b)** 设 $f$ 是积可测函数，$B$ 是值域中的任一可测集。则

$$f_x^{-1}(B) = \{y : f(x, y) \in B\} = (f^{-1}(B))_x$$

而 $f^{-1}(B) \in \mathcal{M} \otimes  \mathcal{N}$，由 (a) 它的纵截口属于 $\mathcal{N}$，即 $f_x^{-1}(B) \in \mathcal{N}$。所以 $f_x$ 可测。横截口同理。∎
