# 逐级加细等半径球覆盖
`imp.metric-discrete-base` · 推出 · strong 边 · 根 `../`

`prop.metric-sigma-discrete-refinement` 度量空间开覆盖的可数层离散加细 + `def.topology-base` 基与子基 + `thm.wellordering` 良序定理 → `prop.metric-discrete-base` 度量空间的分层离散基

固定球心集合 $X$ 的良序，对每个尺度都用这同一良序实施 `prop.metric-sigma-discrete-refinement` 中的分层构造。

对每个 $m\ge1$，将所有半径 $2^{-m}$ 的开球组成的覆盖加细为 $\sigma$-离散开覆盖 $\mathcal V_m$。各 $\mathcal V_m$ 的并只用可数多层。

若 $x\in U$ 且 $U$ 开，取 $m$ 使 $B(x,2^{1-m})\subseteq U$。选 $V\in\mathcal V_m$ 含 $x$。由于 $V$ 包含在某个半径 $2^{-m}$ 的球中，任意 $y\in V$ 都满足 $d(x,y)<2^{1-m}$，故 $x\in V\subseteq U$。因此取并所得的族确实是一个基。
