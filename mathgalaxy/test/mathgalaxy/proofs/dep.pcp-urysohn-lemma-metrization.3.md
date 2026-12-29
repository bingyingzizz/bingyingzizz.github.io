# Urysohn 引理造可数族分离函数 $\implies$ Urysohn 度量化定理
`dep.pcp-urysohn-lemma-metrization` · 推出 · strong 边 · 根 `../`

`lem.urysohn` Урысон 引理 + `def.regular-space` 正则空间 + `prop.t3-shrink` T₃ 的邻域收缩判据 + `def.second-countable` 第二可数空间 + `prop.regular-countability-normal` 正则空间的两种可数条件 + `thm.uniform-limit-continuous` 一致收敛保连续 + `ax.choice` 选择公理 + `def.product-topology` 积拓扑 → `thm.urysohn-metrization` Урысон 度量化定理

满足三角不等式和对称性，且对 $x\ne y$ 取 $O=X\setminus\{y\}$ 可知 $d(x,y)>0$。第 $N$ 项以后的尾和至多为 $2^{-N}$，故级数一致收敛，固定 $x$ 时关于 $y$ 连续，故度量球是开集。上述 $O$ 又包含 $B_d(x,2^{-k})$，所以拓扑一致。映射 $x\mapsto(f_k(x))_k$ 保持距离，因 $d$ 正定故为单射。单位区间的可数积 $[0,1]^{\mathbb N}$ 上的加权距离 

> 续见 proofs/dep.pcp-urysohn-lemma-metrization.4.md
