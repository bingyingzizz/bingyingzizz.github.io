# 用几何级数直接比较尾项
`imp.ratio-geometric-comparison` · 推出 · strong 边 · 根 `../`

`thm.geometric-series` 几何级数 + `thm.comparison-test` 比较判别法 + `thm.series-term-zero` 级数收敛的必要条件 + `thm.p-series` p-级数 → `thm.ratio-test` 比值判别法（d'Alembert）

若 $q<1$，取 $q<r<1$。从某个 $N$ 起有 $a_{n+1}\le r a_n$，归纳得 $a_n\le a_Nr^{n-N}$。由 `thm.geometric-series`，右侧从 $N$ 起的部分和趋于 $a_N/(1-r)$，再由 `thm.comparison-test` 得原级数收敛。

若 $q>1$，包括 $q=+\infty$，则从某个 $N$ 起 $a_{n+1}>a_n$，故 $a_n\ge a_N>0$。由 `thm.series-term-zero` 得原级数发散。

若 $q=1$，考察 $a_n=n^{-p}$。比值 $(n/(n+1))^p$ 在 $p=1,2$ 时都趋于 $1$，但由 `thm.p-series`，前者发散、后者收敛。
