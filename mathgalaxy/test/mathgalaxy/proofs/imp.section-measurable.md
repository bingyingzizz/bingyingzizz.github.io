# 由矩形生成积 $\sigma$ 代数，再对原像取截口
`imp.section-measurable` · 推出 · strong 边 · 根 `../`

`def.section` 截口 + `prop.product-sigma-generated` 可数积的生成集 + `def.measurable-function` 可测函数 → `prop.section-measurable` 截口可测

**(a)** 令 $\mathcal R=\{E\subseteq X\times Y:(\forall x\in X,\ E_x\in\mathcal N)\land(\forall y\in Y,\ E^y\in\mathcal M)\}$。

- **$\mathcal{R}$ 含所有矩形**：若 $E = A \times B$，则

$$E_x = B\quad  (x \in A), \quad  E_x = \emptyset\quad  (x \notin A)$$

两边都在 $\mathcal{N}$ 里（$\mathcal{N}$ 含 $\emptyset$）；横截口同理。

- **$\mathcal{R}$ 是 $\sigma$代数**：截口运算保持并、交、补 —— 例如 $(\bigcup_n E^{(n)})_x = \bigcup_n E^{(n)}_x$、$(E^c)_x = (E_x)^c$（左边先在 $X \times Y$ 中取补，右边在 $Y$ 中取补）。

故 $\mathcal{R}$ 对可数并与补封闭。

由 `prop.product-sigma-generated`，矩形族生成整个积可测结构，故每个积可测集都在 $\mathcal R$ 中，(a) 得证。

> 续见 proofs/imp.section-measurable.2.md
