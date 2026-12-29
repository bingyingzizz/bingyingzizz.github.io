# Urysohn 引理造可数族分离函数 $\implies$ Urysohn 度量化定理
`dep.pcp-urysohn-lemma-metrization` · 推出 · strong 边 · 根 `../`

`lem.urysohn` Урысон 引理 + `def.regular-space` 正则空间 + `prop.t3-shrink` T₃ 的邻域收缩判据 + `def.second-countable` 第二可数空间 + `prop.regular-countability-normal` 正则空间的两种可数条件 + `thm.uniform-limit-continuous` 一致收敛保连续 + `ax.choice` 选择公理 + `def.product-topology` 积拓扑 → `thm.urysohn-metrization` Урысон 度量化定理

$\rho(u,v)=\sum_{k\ge1}2^{-k}|u_k-v_k|$ 诱导积拓扑：每个坐标差不超过 $2^k\rho(u,v)$，故有限坐标限制所成的基本开集都是距离拓扑的开集；反过来，给定 $\varepsilon>0$，取 $N$ 使 $2^{-N}<\varepsilon/2$，前 $N$ 个坐标差均小于 $\varepsilon/2$ 的基本邻域包含于 $\rho$ 球内。故上述映射也是到积空间中像的同胚。

> 这条证明用分离函数构造相容度量，另一条证明直接应用 Nagata–Smirnov 定理。
