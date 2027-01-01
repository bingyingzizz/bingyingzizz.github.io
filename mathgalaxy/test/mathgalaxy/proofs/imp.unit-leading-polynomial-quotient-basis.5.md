# 余式唯一性给出低次幂自由基及常数嵌入
`imp.unit-leading-polynomial-quotient-basis` · 推出 · strong 边 · 根 `../`

`thm.unit-leading-polynomial-division` 首项系数为单位的多项式带余除法 + `prop.quotient-ring-construction` 商环的运算与自然投影 + `def.free-module` 自由模 + `def.polynomial-ring-over-ring` 交换环上的多项式环 → `prop.unit-leading-polynomial-quotient-basis` 单位首项多项式商环的自由基

。

> 设 $R$ 为非零交换含幺环，$f\in R[x]$ 的次数为 $d\ge1$，首项系数是单位（特别地，$f$ 可首一）。记 $A=R[x]/(f)$、$\alpha=x+(f)$。自然的常数映射 $R\to A$ 是单射的含幺环同态，并且
$$1,\alpha,\ldots,\alpha^{d-1}$$
是 $A$ 作为 $R$-模的一组基，故 $A$ 是秩为 $d$ 的有限自由 $R$-模，且 $f(\alpha)=0$。
