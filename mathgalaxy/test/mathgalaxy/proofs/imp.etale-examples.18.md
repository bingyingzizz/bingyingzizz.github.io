# 比较开覆盖与平展覆盖，再对态射和局部常值函数作下降
`imp.etale-examples` · 推出 · strong 边 · 根 `../`

`thm.maximal-ideal-existence` 极大理想存在定理 + `prop.maximal-prime` 极大理想是素理想 + `def.etale-sheaf` 平展层 + `def.flat-module` 平坦模 + `thm.sheafification` 层化 + `def.etale-morphism` 平展态射 + `cor.tensor-quotient` 商环与模的张量积 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `thm.first-iso-module` 模的第一同构定理 + `prop.tensor-vs-basis` 纯张量映射的双线性与张量积维数 + `prop.unit-leading-polynomial-quotient-basis` 单位首项多项式商环的自由基 → `prop.etale-sheaf-examples` 平展层的例子

射，写 $D=R[s,s^{-1}]$。则 $R[t,t^{-1}]\cong D[T]/(T^n-s)$，其中 $T$ 对应 $t$，因 $T^n=s$ 可逆，$T$ 也可逆。由 `prop.unit-leading-polynomial-quotient-basis`，除式 $T^n-s$ 首一，此代数以 $1,T,\ldots,T^{n-1}$ 为自由 $D$-模基；并且根据第 4 条的假设，$n$ 在底环中可逆，故 $nT^{n-1}$ 是单位。两例均满足

> 续见 proofs/imp.etale-examples.19.md
