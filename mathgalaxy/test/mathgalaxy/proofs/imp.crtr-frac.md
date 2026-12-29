# 由二理想情形归纳并用环的第一同构定理
`imp.crtr-frac` · 推出 · strong 边 · 根 `../`

`prop.quotient-ring-construction` 商环的运算与自然投影 + `thm.ring-first-isomorphism` 环的第一同构定理 + `prop.comaximal-unit` 互素理想的单位分解 → `thm.crt-rings` 中国剩余定理（环论形式）

若某些 $I_i=A$，则删去相应分量不改变交理想，直积中也只删去了零环。若没有剩余分量，则两端都是零环。以下设各理想都是真理想。由 `prop.quotient-ring-construction` 逐坐标给出商环自然投影；直积取逐坐标运算，故有保幺环同态 $A\to\prod_{i=1}^k A/I_i$，将元素送到各个剩余类。核恰为 $\bigcap_i I_i$。由 `thm.ring-first-isomorphism`，只需证明满射。

对两个互素理想 $I,J$，由互素理想的单位分解取 $1=u+v$，其中 $u\in I$、$v\in J$。给定代表元 $x,y$，则 $xv+yu$ 模 $I$ 为 $x$，模 $J$ 为 $y$，故满射。

> 续见 proofs/imp.crtr-frac.2.md
