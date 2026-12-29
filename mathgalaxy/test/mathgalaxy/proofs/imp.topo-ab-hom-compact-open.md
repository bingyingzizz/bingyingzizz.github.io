# 在紧 Hausdorff 探测源上作有限闭细化
`imp.topo-ab-hom-compact-open` · 推出 · strong 边 · 根 `../`

`def.topo-ab-group` 拓扑阿贝尔群 + `def.compact-open-topology` 紧开拓扑 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `prop.compact-basic-operations` 紧性的基本操作 + `def.hausdorff` Hausdorff 空间 → `prop.topo-ab-hom-compact-open` 连续同态空间的拓扑群结构

逐点加法与取负保持群同态，因为值域 $N$ 是阿贝尔群，也保持连续性。取负对紧开子基 $W_{g,U}$ 的原像为 $W_{g,-U}$，其中 $-U$ 开。设 $f+h\in W_{g,U}$，$g:S\to M$ 为连续探测，$S$ 紧 Hausdorff。对每个 $s\in S$，由加法连续性，选 $N$ 中开邻域 $V_s,W_s$ 分别包含 $f(g(s)),h(g(s))$，满足 $V_s+W_s\subseteq U$。连续性使 $O_s=(f\circ g)^{-1}(V_s)\cap(h\circ g)^{-1}(W_s)$ 是 $s$ 的开邻域。由紧 Hausdorff 的正规性，取 $s$ 的闭邻域 $K_s\subseteq O_s$（内含 $s$ 的开邻域）。有限多个 $K_s$ 的内部覆盖 $S$。每个 $K_s$ 都紧 Hausdorff，限制 $g|_{K_s}$ 仍是允许

> 续见 proofs/imp.topo-ab-hom-compact-open.2.md
