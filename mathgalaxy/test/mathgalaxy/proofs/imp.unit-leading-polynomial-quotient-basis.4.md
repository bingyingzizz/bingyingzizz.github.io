# 余式唯一性给出低次幂自由基及常数嵌入
`imp.unit-leading-polynomial-quotient-basis` · 推出 · strong 边 · 根 `../`

`thm.unit-leading-polynomial-division` 首项系数为单位的多项式带余除法 + `prop.quotient-ring-construction` 商环的运算与自然投影 + `def.free-module` 自由模 + `def.polynomial-ring-over-ring` 交换环上的多项式环 → `prop.unit-leading-polynomial-quotient-basis` 单位首项多项式商环的自由基

每个剩余类唯一写为 $\sum_{i=0}^{d-1}c_i\alpha^i$，其中 $c_i\in R$，因为唯一余式的系数唯一。由 `def.free-module`，所列 $d$ 个幂构成一组 $R$-基。商映射把 $x$ 送到 $\alpha$，把 $f$ 送到零，所以 $f(\alpha)=0$

> 续见 proofs/imp.unit-leading-polynomial-quotient-basis.5.md
