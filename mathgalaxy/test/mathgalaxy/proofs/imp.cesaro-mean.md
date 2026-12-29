# 分开估计固定的前段与误差小的尾段
`imp.cesaro-mean` · 推出 · strong 边 · 根 `../`

`def.sequence-limit` 数列极限 + `thm.triangle` 三角不等式 + `lem.archimedean` Archimedes 性质 → `thm.cesaro-mean-limit` Cesàro 平均收敛

设 $a_n\to L$。给定 $\varepsilon>0$，取 $N$ 使 $k>N$ 时 $|a_k-L|<\varepsilon$。因 $\sigma_n-L=\frac1n\sum_{k=1}^{n}(a_k-L)$，由三角不等式，对 $n>N$ 有
$$|\sigma_n-L|\le\frac1n\sum_{k=1}^{N}|a_k-L|+\frac{n-N}{n}\varepsilon .$$
$N$ 已固定，右端第一项的分子与 $n$ 无关。由 `lem.archimedean`，$n$ 充分大时这一项小于 $\varepsilon$，所以 $|\sigma_n-L|<2\varepsilon$。由 $\varepsilon$ 的任意性得 $\sigma_n\to L$。

**逆命题不真。** 取 $a_n=(-1)^n$，则 $\sigma_n$ 只取 $0$ 或 $-1/n$，故 $\sigma_n\to0$，但 $a_n$ 不收敛。
