# 将 Cauchy 列的尾部放进紧邻域的平移
`imp.local-field-complete` · 推出 · strong 边 · 根 `../`

`def.local-valued-field` 局部域 + `thm.metric-compact-equiv` 紧的三个等价刻画 → `prop.local-field-complete` 局部域的完备性

由 `def.local-valued-field`，零有紧邻域 $C$，取 $\varepsilon>0$ 使 $B(0,\varepsilon)\subseteq C$。若 $(x_n)$ 是 Cauchy 列，则存在 $N$，使得对每个 $n\ge N$ 都有 $|x_n-x_N|<\varepsilon$。所以尾部落在 $x_N+C$ 中。

平移保持距离，故 $x_N+C$ 紧。由 `thm.metric-compact-equiv`，它作为度量空间是完备的。列的尾部在其中收敛，故原列也在 $F$ 中收敛。
