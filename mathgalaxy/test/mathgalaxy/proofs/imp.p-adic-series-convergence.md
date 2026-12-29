# 由超度量不等式控制尾和，再用完备性
`imp.p-adic-series-convergence` · 推出 · strong 边 · 根 `../`

`thm.p-adic-completion` p 进完备化的域结构及绝对值延拓 + `def.complete` 完备 + `def.metric-convergence` 度量收敛 → `prop.p-adic-series-convergence` p 进级数收敛判据

若部分和序列 $s_N$ 在此度量下收敛到 $s$，则由强三角不等式有 $|x_n|_p=|s_n-s_{n-1}|_p\le\max(|s_n-s|_p,|s_{n-1}-s|_p)\to0$（$n\ge2$）。反之，反复用完备化上的非 Archimedes 不等式，对 $m>n$ 有
$$\Bigl|\sum_{k=n+1}^{m}x_k\Bigr|_p\le\max_{n<k\le m}|x_k|_p.$$
给定 $\varepsilon>0$，通项趋于零保证充分靠后的各项绝对值都小于 $\varepsilon$，故上式右端也小于 $\varepsilon$。部分和是 Cauchy 列，由 $\mathbb Q_p$ 的完备性知它收敛。
