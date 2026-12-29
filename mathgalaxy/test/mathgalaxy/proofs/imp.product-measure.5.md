# 矩形上的预测度 $\implies$ Carathéodory 扩张得到乘积测度
`imp.product-measure` · 推出 · strong 边 · 根 `../`

`def.premeasure` 预测度 + `prop.fundamental-class-ring` 基本类生成的集合环 + `prop.product-sigma-generated` 可数积的生成集 + `prop.caratheodory-extension` Carathéodory 扩张定理 + `thm.mct` 单调收敛定理 + `thm.caratheodory-uniqueness` Carathéodory 扩张的唯一性 → `thm.product-measure-construction` 乘积测度的构造与唯一性

**③ $\mu_{0}$ 良定义并有限可加。** 设 $E = \bigsqcup_i R_i = \bigsqcup_l R_l'$ 是两种写法。对每个 $i$，$R_i = \bigsqcup_l (R_i \cap R_l')$，由 ① 得 $\mu_{0}(R_i) = \sum_l \mu_{0}(R_i \cap R_l')$；同理 $\mu_{0}(R_l') = \sum_i \mu_{0}(R_i \cap R_l')$。两边对 $i$、$l$ 求和（非负项，次序可换）：$\sum_i \mu_{0}(R_i) = \sum_{i,l} \mu_{0}(R_i \cap R_l') = \sum_l \mu_{0}(R_l')$。故 $\mu_{0}(E)$ 不依赖写法，在 $\mathcal{A}$ 上定义；有限不交并同理得有限可加。

> 续见 proofs/imp.product-measure.6.md
