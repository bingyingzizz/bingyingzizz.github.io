# 直接构造各坐标对应的幂等元
`imp.crt-rings` · 推出 · strong 边 · 根 `../`

`prop.comaximal-unit` 互素理想的单位分解 + `prop.quotient-ring-construction` 商环的运算与自然投影 → `thm.crt-rings` 中国剩余定理（环论形式）

对每个 $j\ne i$，由互素理想的单位分解取 $u_{ij}\in I_i$、$v_{ij}\in I_j$ 使 $u_{ij}+v_{ij}=1$。令
$$e_i=\prod_{j\ne i}v_{ij},$$
空积取 $1$。则 $e_i$ 模 $I_i$ 为 $1$，模每个 $I_j$（$j\ne i$）为 $0$。因此在商环 $A/J$ 中，各剩余类 $e_i+J$ 满足 $(e_i+J)^2=e_i+J$，不同下标的乘积为零，且 $\sum_i(e_i+J)=1+J$。给定各分量的代表元 $x_i$，取 $a=\sum_i x_i e_i$ 即得原像，故为同构。特别地，当 $I+I'=A$ 且 $1=u+v$、$u\in I$、$v\in I'$ 时，两个坐标对应的元素可取 $v,u$。

> 这些元素在模去诸理想的交之后幂等，在原环中未必幂等。
