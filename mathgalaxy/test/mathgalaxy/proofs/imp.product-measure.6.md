# 矩形上的预测度 $\implies$ Carathéodory 扩张得到乘积测度
`imp.product-measure` · 推出 · strong 边 · 根 `../`

`def.premeasure` 预测度 + `prop.fundamental-class-ring` 基本类生成的集合环 + `prop.product-sigma-generated` 可数积的生成集 + `prop.caratheodory-extension` Carathéodory 扩张定理 + `thm.mct` 单调收敛定理 + `thm.caratheodory-uniqueness` Carathéodory 扩张的唯一性 → `thm.product-measure-construction` 乘积测度的构造与唯一性

**④ $\mu_{0}$ 是预测度。** 设 $E = \bigsqcup_{k} E_k \in \mathcal{A}$，$E_k \in \mathcal{A}$。写 $E = \bigsqcup_i R_i$，$E_k = \bigsqcup_l R_{kl}$。对每个 $i$，$R_i = \bigsqcup_{k,l} (R_i \cap R_{kl})$ 是可数不交的矩形分解，由 ①：$\mu_{0}(R_i) = \sum_{k,l} \mu_{0}(R_i \cap R_{kl})$。对 $i$ 求和并交换（非负项）：

$$\mu_{0}(E) = \sum_{k,l} \sum_i \mu_{0}(R_i \cap R_{kl}) = \sum_{k,l} \mu_{0}(R_{kl}) = \sum_k \mu_{0}(E_k),$$

> 续见 proofs/imp.product-measure.7.md
