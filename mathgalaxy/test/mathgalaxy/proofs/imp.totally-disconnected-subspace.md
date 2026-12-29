# 在环境空间中考察连通子集
`imp.totally-disconnected-subspace` · 推出 · strong 边 · 根 `../`

`def.subspace-topology` 子空间拓扑 + `prop.subspace-transitive` 子空间拓扑的传递性 + `def.clopen` 闭开集 + `def.totally-disconnected` 完全不连通空间 + `def.connected` 连通与连通分量 → `prop.totally-disconnected-subspace` 全不连通对子空间封闭

若 $C\subseteq Y\subseteq X$，则从 $Y$ 和从 $X$ 诱导到 $C$ 的拓扑相同。故 $Y$ 中的每个非空连通子集在 $X$ 中仍连通，只能包含在 $X$ 的一个单点连通分量内。又若 $K$ 在 $X$ 中既闭又开，则 $K\cap Y$ 和 $Y\setminus K$ 都在 $Y$ 中开，故 $K\cap Y$ 闭开。
