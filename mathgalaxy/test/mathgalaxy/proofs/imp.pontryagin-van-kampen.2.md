# 分离实向量因子，在紧开子群和离散商上比较求值
`imp.pontryagin-van-kampen` · 推出 · strong 边 · 根 `../`

`thm.lc-structure` 局部紧阿贝尔群结构定理 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `thm.pid-injective-divisible` 内射等价于可除 + `prop.pontryagin-finite-dim-banach` 实赋范空间的 Pontryagin 对偶 + `prop.evaluation-bidual` 求值映射与代数双对偶 + `thm.norm-equiv-finite-dim` 有限维范数等价 + `lem.pontryagin-dual-topology` 紧开拓扑与对偶群 + `lem.pontryagin-compact-discrete-bidual` 离散群与紧群的双对偶 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.topological-group-translations` 拓扑群的平移是同胚 + `prop.circle-group-divisible` 圆群可除 → `thm.pontryagin-van-kampen` Pontryagin–van Kampen 对偶

$r:M\to V$。它在开子群上连续，因而处处连续。令 $B=\ker r$。加法给出拓扑群同构
$$V\times B\longrightarrow M,\qquad (v,b)\longmapsto v+b,$$
其逆为 $x\mapsto(r(x),x-r(x))$。由于 $B\cap(V\times K)=K$，$K$ 是 

> 续见 proofs/imp.pontryagin-van-kampen.3.md
