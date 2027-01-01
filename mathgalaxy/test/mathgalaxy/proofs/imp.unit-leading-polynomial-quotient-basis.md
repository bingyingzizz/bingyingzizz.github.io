# 余式唯一性给出低次幂自由基及常数嵌入
`imp.unit-leading-polynomial-quotient-basis` · 推出 · strong 边 · 根 `../`

`thm.unit-leading-polynomial-division` 首项系数为单位的多项式带余除法 + `prop.quotient-ring-construction` 商环的运算与自然投影 + `def.free-module` 自由模 + `def.polynomial-ring-over-ring` 交换环上的多项式环 → `prop.unit-leading-polynomial-quotient-basis` 单位首项多项式商环的自由基

应用 `thm.unit-leading-polynomial-division`，对任意 $g\in R[x]$，存在唯一的 $q,r$ 使 $g=qf+r$ 且 $r=0$ 或 $\deg r<d$。若另一个代表为 $g+hf$，则它的商为 $q+h$、余式仍为 $r$，唯一性说明同一剩余类恰有一个次数

> 续见 proofs/imp.unit-leading-polynomial-quotient-basis.2.md
