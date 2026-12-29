# 由二理想情形归纳并用环的第一同构定理
`imp.crtr-frac` · 推出 · strong 边 · 根 `../`

`prop.quotient-ring-construction` 商环的运算与自然投影 + `thm.ring-first-isomorphism` 环的第一同构定理 + `prop.comaximal-unit` 互素理想的单位分解 → `thm.crt-rings` 中国剩余定理（环论形式）

单个理想时满射显然。设前 $k-1$ 个理想的任意剩余类已有共同代表元 $x$，令 $J=\bigcap_{i<k}I_i$。对每个 $i<k$，由 $I_i+I_k=A$ 得 $a_i\in I_i$ 满足 $a_i\equiv1\pmod{I_k}$。于是 $\prod_{i<k}a_i\in J$ 且仍模 $I_k$ 为 $1$，故 $J+I_k=A$。用二理想情形取模 $J$ 为 $x$、模 $I_k$ 为指定末项的元素，便同时满足全部要求。

> 归纳时须先验证末项与前面所有理想的交互素。
