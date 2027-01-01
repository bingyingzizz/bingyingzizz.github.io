# 由强三角不等式控制尾和，再用完备性
`imp.nonarch-series-convergence` · 推出 · strong 边 · 根 `../`

`def.nonarch-absolute-value` 非 Archimedes 绝对值 + `def.complete` 完备 + `def.metric-convergence` 度量收敛 → `prop.nonarch-series-convergence` 非 Archimedes 完备赋值域的级数判据

记 $s_N=\sum_{k=1}^{N}x_k$。若 $s_N\to s$，则对 $n\ge2$ 由 `def.nonarch-absolute-value` 得
$$|x_n|=|s_n-s_{n-1}|\le\max(|s_n-s|,|s_{n-1}-s|)\to0.$$
反之，若 $|x_n|\to0$，反复应用强三角不等式，对 $m>n$ 有
$$|s_m-s_n|\le\max_{n<k\le m}|x_k|.$$
给定 $\varepsilon>0$，充分靠后的项均满足 $|x_k|<\varepsilon$，故部分和构成 Cauchy 列。由 `def.complete`，该序列在 $K$ 中收敛。
