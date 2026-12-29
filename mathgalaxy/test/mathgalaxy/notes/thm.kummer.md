# Kummer 判别法　`thm.kummer`　·　说明
根 `../`

取 $c_n=1$ 得到比值判别法的常见情形，取 $c_n=n$ 对应 Raabe 判别法，取 $c_n=n\ln n$（$n\ge2$）可得到 Bertrand 判别法。

收敛分支只需 $\liminf K_n>0$。应用发散判据时，除了要求最终 $K_n\le0$，还要求 $\sum 1/c_n$ 发散。

根值判别法的收敛分支也可这样处理。若正项满足 $\limsup\sqrt[n]{a_n}<r<1$，则最终 $a_n\le r^n$。取 $c_n=r^{n+1}/((1-r)a_n)$，便有 $K_n=r^{n+1}/a_{n+1}\ge1$ 对充分大的 $n$ 成立。
