# 比较判别法与收敛级数的线性性
`imp.absolute-convergence-positive-negative-parts` · 推出 · strong 边 · 根 `../`

`thm.comparison-test` 比较判别法 + `thm.series-linearity` 收敛级数的线性组合 → `thm.absolute-convergence-positive-negative-parts` 绝对收敛的正负部刻画

逐项有 $0\le u_n^+\le|u_n|$、$0\le u_n^-\le|u_n|$，且 $|u_n|=u_n^++u_n^-$。若 $\sum|u_n|$ 收敛，比较判别法分别给出 $\sum u_n^+$ 和 $\sum u_n^-$ 收敛。若两者都收敛，级数线性性给出 $\sum(u_n^++u_n^-)$ 收敛，即 $\sum u_n$ 绝对收敛。∎
