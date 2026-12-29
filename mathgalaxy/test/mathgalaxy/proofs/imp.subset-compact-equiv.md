# 将完备性换成环境空间中的闭性
`imp.subset-compact-equiv` · 推出 · strong 边 · 根 `../`

`prop.complete-subspace` 度量子空间的完备性与闭性 + `prop.metric-subspace-topology` 限制度量与子空间拓扑 + `thm.metric-compact-equiv` 紧的三个等价刻画 → `prop.subset-compact-equiv` 子集的紧性刻画

由 `prop.metric-subspace-topology`，$A$ 是 $X$ 的紧集，当且仅当度量空间 $(A,d|_A)$ 紧。对后者应用 `thm.metric-compact-equiv`，其紧性等价于完备且全有界。由 `prop.complete-subspace`，完备子空间在环境空间中闭。这一步不需要 $X$ 完备。反过来，$X$ 完备时每个闭子空间都完备。故在题设下可把 $A$ 的完备性换成 $A$ 在 $X$ 中的闭性，即得结论。
