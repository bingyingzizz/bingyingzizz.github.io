# 先按两坐标中的较大者排序
`imp.infinite-cardinal-square` · 推出 · strong 边 · 根 `../`

`thm.wellordering` 良序定理 + `prop.initial-ordinal` 基数的初始序数代表 + `thm.wellorder-ordinal` 良序集的序型 + `thm.ordinal-trichotomy` 序数可比 + `prop.finite-set-laws` 有限集的基本性质 + `thm.schroder-bernstein` Schröder–Bernstein 定理 → `lem.infinite-cardinal-square` 无限基数的平方

**化为初始序数。** 设 $X$ 是无限集。由良序定理和 `prop.initial-ordinal`，$X$ 与某个无限的初始序数 $\kappa$ 等势。双射 $f:X\to\kappa$ 给出双射 $(x,y)\mapsto(f(x),f(y))$，所以只须证明每个无限初始序数 $\kappa$ 都与 $\kappa\times\kappa$ 等势。假设有反例，取其中最小的 $\kappa$。

> 续见 proofs/imp.infinite-cardinal-square.2.md
