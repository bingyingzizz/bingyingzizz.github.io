# 网　`def.net`　·　说明
根 `../`

网在拓扑空间中的收敛由 `def.topological-convergence` 定义；网与其尾滤子的收敛等价性见 `prop.net-tail-filter-convergence`。

连续性和紧性的网判据见 `prop.net-continuity` 与 `prop.net-compactness`。

序列的子网未必是子列，因为 $h$ 可以重复取值，指标集也可以不可数。`prop.compact-vs-sequential` 的积空间中有一个没有收敛子列的序列，但空间紧，所以由 `prop.net-compactness`，这个序列仍有收敛子网。

有的教材不要求 $h$ 保序，只要求对每个 $\lambda$ 都有 $\mu_0$，使 $\mu\ge\mu_0$ 时 $h(\mu)\ge\lambda$。保序共尾映射满足这个较弱的条件。

在序空间 $[0,\omega_1]$ 中，$[0,\omega_1)$ 不闭，但其中的序列都不会收敛到 $\omega_1$。原因是至多可数个小于 $\omega_1$ 的序数，其上确界仍小于 $\omega_1$。把所有小于 $\omega_1$ 的序数按大小排列，所得的网却收敛到 $\omega_1$。
