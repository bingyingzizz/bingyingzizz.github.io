# Urysohn 引理造可数族分离函数 $\implies$ Urysohn 度量化定理
`dep.pcp-urysohn-lemma-metrization` · 推出 · strong 边 · 根 `../`

`lem.urysohn` Урысон 引理 + `def.regular-space` 正则空间 + `prop.t3-shrink` T₃ 的邻域收缩判据 + `def.second-countable` 第二可数空间 + `prop.regular-countability-normal` 正则空间的两种可数条件 + `thm.uniform-limit-continuous` 一致收敛保连续 + `ax.choice` 选择公理 + `def.product-topology` 积拓扑 → `thm.urysohn-metrization` Урысон 度量化定理

在可数基中对每对 $\overline{B_m}\subseteq B_n$，由 Urysohn 引理取连续函数 $f:X\to[0,1]$，在 $\overline{B_m}$ 上为零，在 $X\setminus B_n$ 上为一。把所得函数列为 $f_k$，不足时补零。任给 $x\in O$ 且 $O$ 开，由正则性可选 $x\in B_m\subseteq\overline{B_m}\subseteq B_n\subseteq O$。相应 $f_k$ 在 $x$ 处为零，在 $O$ 外为一。因此

$$d(x,y)=\sum_{k\ge1}2^{-k}|f_k(x)-f_k(y)|$$

> 续见 proofs/dep.pcp-urysohn-lemma-metrization.3.md
