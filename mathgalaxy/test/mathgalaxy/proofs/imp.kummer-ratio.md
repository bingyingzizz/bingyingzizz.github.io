# 在 Kummer 判别法中取常数辅助数列
`imp.kummer-ratio` · 推出 · strong 边 · 根 `../`

`thm.kummer` Kummer 判别法 + `def.limsup-liminf` 数列的上、下极限 + `thm.p-series` p-级数 → `thm.ratio-test` 比值判别法（d'Alembert）

在 `thm.kummer` 中取 $c_n=1$，则 $K_n=a_n/a_{n+1}-1$。

若 $0\le q<1$，取 $q<r<1$。最终 $a_{n+1}/a_n<r$，故由 `def.limsup-liminf` 得 $\liminf K_n\ge 1/r-1>0$。由 Kummer 判别法的收敛条件，$\sum a_n$ 收敛。

若 $1<q\le+\infty$，最终 $a_{n+1}/a_n>1$，故 $K_n<0$。又 $\sum 1/c_n$ 的前 $N$ 项和为 $N$，因而发散。由 Kummer 判别法的发散条件，$\sum a_n$ 发散。

若 $q=1$，取 $a_n=1/n$ 和 $a_n=1/n^2$。两者的比值分别是 $n/(n+1)$ 和它的平方，极限都是 $1$，而 `thm.p-series` 表明前者发散、后者收敛。
