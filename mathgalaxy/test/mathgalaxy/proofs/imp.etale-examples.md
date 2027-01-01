# 比较开覆盖与平展覆盖，再对态射和局部常值函数作下降
`imp.etale-examples` · 推出 · strong 边 · 根 `../`

`thm.maximal-ideal-existence` 极大理想存在定理 + `prop.maximal-prime` 极大理想是素理想 + `def.etale-sheaf` 平展层 + `def.flat-module` 平坦模 + `thm.sheafification` 层化 + `def.etale-morphism` 平展态射 + `cor.tensor-quotient` 商环与模的张量积 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `thm.first-iso-module` 模的第一同构定理 + `prop.tensor-vs-basis` 纯张量映射的双线性与张量积维数 + `prop.unit-leading-polynomial-quotient-basis` 单位首项多项式商环的自由基 → `prop.etale-sheaf-examples` 平展层的例子

**1. 开覆盖与反例。** 开浸入是平展态射，两个开集在底上的纤维积就是交集，因此限制后满足通常的层条件。取 $X=\operatorname{Spec}\mathbb R$，令 $F(U)$ 为所有从 $U(\mathbb R)=\operatorname{Hom}_X(X,U)$ 到 $\mathbb Z$ 的函数，限制用预合成定义。每个实点的像都落在某个覆盖开集内，故

> 续见 proofs/imp.etale-examples.2.md
