# Stone 覆盖加细与内射维数移位
`imp.cond-stone-cech-acyclic-criterion` · 推出 · strong 边 · 根 `../`

固定同一规模界。每个测试对象 $U$ 由 `prop.chaus-quotient-of-free` 给出的 $\beta U^{\mathrm{disc}}\to U$ 覆盖；`prop.free-chaus-clopen` 给出基数界 $|\beta U^{\mathrm{disc}}|\le2^{2^{|U|}}<\kappa$，且由 `cor.stonean-retract` 和 `prop.stonean-basic`，自由紧空间是 Stonean，因而是 Stone。于是任意有限覆盖可逐项作此替换，再取有限不交并（仍为界内 Stone 空间），成为单个界内 Stone 满射。Stone 满射的各重纤维积仍是界内 Stone 空间：由 `prop.chaus-limits` 它们是有限乘积的闭子空间，连通子集的坐标投影只能是单点（`prop.connected-image-closure`）。

若第一条件成立，则各神经项均零调，由 `cor.cech-acyclic-cover` 计算固定覆盖的 Čech 上同调，得第二条件。增广在第零次和负一次的正合性由层条件给出。

> 续见 proofs/imp.cond-stone-cech-acyclic-criterion.4.md
