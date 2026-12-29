# 用三角不等式比较尾项
`imp.cauchy-subsequence-limit` · 推出 · strong 边 · 根 `../`

`def.metric-space` 距离空间 + `def.metric-convergence` 度量收敛 + `def.complete` 完备 → `prop.cauchy-subsequence-limit` Cauchy 列的子列极限

给定 $\varepsilon>0$。若 $x_n\to x$，取 $N$ 使 $n\ge N$ 时 $d(x_n,x)<\varepsilon/2$。由三角不等式，$m,n\ge N$ 时有 $d(x_m,x_n)\le d(x_m,x)+d(x,x_n)<\varepsilon$，故它是 Cauchy 列。

再设 $(x_n)$ 是 Cauchy 列，且子列 $x_{n_k}\to x$。先取 $N$ 使任意两个下标至少为 $N$ 的项相距小于 $\varepsilon/2$，再固定 $n_k\ge N$ 使 $d(x_{n_k},x)<\varepsilon/2$。于是 $n\ge N$ 时有 $d(x_n,x)\le d(x_n,x_{n_k})+d(x_{n_k},x)<\varepsilon$。
