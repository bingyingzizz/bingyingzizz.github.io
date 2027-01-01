# 用单调的尾部确界夹住数列
`imp.limsup-criterion` · 推出 · strong 边 · 根 `../`

`def.limsup-liminf` 数列的上、下极限 + `def.sequence-limit` 数列极限 + `def.extended-real` 扩充实数 [−∞,+∞] + `def.bound` 界与确界 + `prop.extended-real-complete-order` 扩充实数的确界完备性 → `prop.limsup-criterion` 上下极限与数列收敛

由 `prop.extended-real-complete-order`，以下所有在扩充实数中取得的上下确界均存在。

**尾部确界的极限。** 尾集随 $n$ 增大而缩小，故 $U_n$ 非增，$V_n$ 非减。对任意 $n,k$ 取 $m=\max\{n,k\}$，则 $V_n\le V_m\le U_m\le U_k$，因而 $\liminf x_n\le\limsup x_n$。

令 $u=\inf_n U_n$。若 $u$ 有限，则任给 $\varepsilon>0$，存在 $N$ 使 $u\le U_n\le U_N<u+\varepsilon$（$n\ge N$）。若 $u=-\infty$，则 $U_n$ 最终低于任意实数；若 $u=+\infty$，则各项都是 $+\infty$。三种情形都有 $U_n\to u=\limsup x_n$。对 $-x_n$ 用同一论证得 $V_n\to\liminf x_n$。

> 续见 proofs/imp.limsup-criterion.2.md
