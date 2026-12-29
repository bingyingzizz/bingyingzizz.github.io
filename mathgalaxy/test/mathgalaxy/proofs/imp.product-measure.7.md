# 矩形上的预测度 $\implies$ Carathéodory 扩张得到乘积测度
`imp.product-measure` · 推出 · strong 边 · 根 `../`

`def.premeasure` 预测度 + `prop.fundamental-class-ring` 基本类生成的集合环 + `prop.product-sigma-generated` 可数积的生成集 + `prop.caratheodory-extension` Carathéodory 扩张定理 + `thm.mct` 单调收敛定理 + `thm.caratheodory-uniqueness` Carathéodory 扩张的唯一性 → `thm.product-measure-construction` 乘积测度的构造与唯一性

其中第二步用 ③（$R_{kl} = \bigsqcup_i (R_i \cap R_{kl})$ 有限分解）。$\mu_{0}(\emptyset) = 0$ 显然。所以 $\mu_{0}$ 是 $\mathcal{A}$ 上的预测度。

**⑤ 扩张。** 由矩形生成积 $\sigma$ 代数，且每个矩形属于 $\mathcal A$，反之 $\mathcal A$ 中的集合都是有限个矩形的并，故 $\sigma(\mathcal A)=\mathcal M\otimes\mathcal N$。对上述预测度应用预测度还原定理，所得外测度在这个 $\sigma$ 代数上的限制是测度，且在 $\mathcal A$ 上等于 $\mu_0$。

> 续见 proofs/imp.product-measure.8.md
