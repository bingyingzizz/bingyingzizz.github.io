# 由列紧性排除函数值无界的序列
`imp.compact-sequential-bounded` · 推出 · strong 边 · 根 `../`

`thm.metric-compact-equiv` 紧的三个等价刻画 + `def.metric-continuity` 度量空间的连续 → `prop.continuous-bounded-on-compact` 紧集上连续 ⟹ 有界

若 $f$ 无界，对每个正整数 $n$ 取 $x_n\in X$ 使 $|f(x_n)|>n$。由 `thm.metric-compact-equiv`，存在子列 $x_{n_k}\to x\in X$。在 `def.metric-continuity` 中取 $\varepsilon=1$，得到 $\delta>0$。当 $k$ 足够大时，$d(x_{n_k},x)<\delta$，故
$$n_k<|f(x_{n_k})|\le |f(x)|+|f(x_{n_k})-f(x)|<|f(x)|+1.$$
这与 $n_k\ge k$ 矛盾。
