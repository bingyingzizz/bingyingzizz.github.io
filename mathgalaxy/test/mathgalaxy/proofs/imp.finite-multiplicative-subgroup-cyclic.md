# 用多项式根数上界检验幂方程判据
`imp.finite-multiplicative-subgroup-cyclic` · 推出 · strong 边 · 根 `../`

`prop.root-bound` 根的个数不超过次数 + `prop.cyclic-by-power-count` 用幂方程的解数判别循环群 → `thm.finite-multiplicative-subgroup-cyclic` 域的乘法群的有限子群是循环群

设 $d$ 是 $|G|$ 的正因数。非零多项式 $X^d-1$ 在 $F$ 中至多有 $d$ 个根（`prop.root-bound`），故在 $G$ 中也至多有 $d$ 个解。由 `prop.cyclic-by-power-count`，$G$ 是循环群。若 $F$ 有限，取 $G=F^\times$ 即得特例。
