# $T_F \pm F$ 递增 $\implies BV$ 的 Jordan 分解
`imp.bv-jordan` · 推出 · strong 边 · 根 `../`

`lem.variation-monotone` T_F ± F 递增 + `def.bounded-variation` 有界变差函数 → `thm.bv-jordan` 有界变差函数的 Jordan 分解

对任一增量 $z$ 有 $\max(|\Re z|,|\Im z|)\le |z|\le|\Re z|+|\Im z|$，逐项求和取上确界即得 (a)。

若 $F=G-H$，则任意分割上的变差和至多为 $G(x_n)-G(x_0)+H(x_n)-H(x_0)$，从而不超过两个有界递增函数的振幅之和。反之，若实值 $F\in BV$，则 $|F(x)|\le |F(0)|+T_F(+\infty)$，故由变差引理，$(T_F+F)/2$ 与 $(T_F-F)/2$ 都有界递增，其差为 $F$。

> 实值分解用两个有限递增函数作差；复值情形先分别处理实部和虚部。
