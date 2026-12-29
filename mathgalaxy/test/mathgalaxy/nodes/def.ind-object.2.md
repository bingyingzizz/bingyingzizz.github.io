# Ind-对象　`def.ind-object`　·　续页（第 2 页）
[在星图里打开](../#n=def.ind-object)　·　第 1 页 [nodes/def.ind-object.md](./def.ind-object.md)

## 陈述（续）
局部小范畴 $\mathcal{C}$ 的一个 **Ind-对象**「$\varinjlim_{i \in I} X_{i}$」是一个以小滤过范畴为指标的图 $(X_{i})_{i \in I}$。它们组成范畴 $\operatorname{Ind}(\mathcal{C})$，其 Hom 为

$$\operatorname{Hom}_{\operatorname{Ind}(\mathcal{C})}\Bigl(\text{“}\varinjlim_{i \in I} X_{i}\text{”},\ \text{“}\varinjlim_{j \in J} Y_{j}\text{”}\Bigr) \;=\; \varprojlim_{i \in I^{\mathrm{op}}}\ \varinjlim_{j \in J}\ \operatorname{Hom}_{\mathcal{C}}(X_{i}, Y_{j}).$$

复合与恒等态射逐阶段给出，见 `prop.ind-composition`。

> 续见 [nodes/def.ind-object.3.md](./def.ind-object.3.md)
