# 几何级数控制算子幂的和，乘法连续性给出双侧逆
`imp.fa-neumann` · 推出 · strong 边 · 根 `../`

`prop.operator-algebra` 算子乘法的范数不等式 + `thm.bounded-operators-banach` B(E,F) 完备 + `thm.geometric-series` 几何级数 → `thm.neumann-series` Neumann 级数

约定 $u^0=I$，故 $\|u^0\|\le1$，零空间上也成立。由复合的范数估计，归纳得 $\|u^k\|\le\|u\|^k$（$k\ge1$）。因此 $\sum_{k\ge0}\|u^k\|\le(1-\|u\|)^{-1}$。任意有限尾和的范数都不超过相应几何级数的尾和，故部分和为 Cauchy 列。由有界算子空间的完备性，级数在 $B(E)$ 中收敛，记其和为 $v$。
令 $s_n=\sum_{k=0}^{n-1}u^k$，则 $(I-u)s_n=s_n(I-u)=I-u^n$。因 $\|u^n\|\to0$，由乘法连续性取极限得 $(I-u)v=v(I-u)=I$。所以 $v=(I-u)^{-1}$，且 $\|v\|\le(1-\|u\|)^{-1}$。再对尾和求和得到 $\|v-s_n\|\le\|u\|^n/(1-\|u\|)$。

> 次乘性给出几何级数估计，完备性保证部分和按算子范数收敛。
