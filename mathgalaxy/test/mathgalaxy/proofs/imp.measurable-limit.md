# 生成元判定与坐标分解 $\implies$ 可测函数对极限与代数运算封闭
`imp.measurable-limit` · 推出 · strong 边 · 根 `../`

`prop.measurable-level-sets` 实值与扩充实值函数的水平集判据 + `prop.measurable-product-and-realimag` 积空间与实虚部 + `prop.measurable-criterion` 可测性的两条判定准则 + `cor.continuous-measurable` 连续 ⟹ Borel 可测 → `prop.measurable-closure` 可测函数的封闭性

以下对扩充实值函数使用 `prop.measurable-level-sets`，对复值函数使用 `prop.measurable-product-and-realimag`。

**① 上确界与取大。** $\{\sup_j f_j>a\}=\bigcup_j\{f_j>a\}$ 是可数并，故 $\sup_j f_j$ 可测。$\max\{f,g\}$ 是序列 $f,g,g,g,\ldots$ 的上确界。

**② 取负与下确界。** $\{-f>a\}=\{f<-a\}=\bigcup_{n\ge1}\bigl(X\setminus\{f>-a-\tfrac1n\}\bigr)\in\mathcal{M}$，故 $-f$ 可测，从而 $\inf_j f_j=-\sup_j(-f_j)$ 可测。

> 续见 proofs/imp.measurable-limit.2.md
