# 用求值映射嵌入，反向用有限个坐标分离
`imp.tychonoff-cube` · 推出 · strong 边 · 根 `../`

`def.completely-regular-space` 完全正则空间 + `def.product-topology` 积拓扑 + `def.subspace-topology` 子空间拓扑 + `prop.product-continuity` 积拓扑的坐标判据 + `prop.subspace-continuity` 子空间拓扑的映射判据 → `prop.tychonoff-cube` 完全正则空间的方体嵌入判据

反之，完全正则性在同胚下不变，故可把 $X$ 看作方体的子空间。由 `prop.subspace-continuity` 和 `prop.product-continuity`，每个坐标限制到 $X$ 上都连续。不同点可由某个坐标上的不交开邻域分离，故单点闭。若 $x\in X$ 不在相对闭集 $F$ 中，由积拓扑的基，可取有限坐标集 $J$ 和正数 $r_j$，使所有满足 $|y_j-x_j|<r_j$（$j\in J$）的 $y\in X$ 都避开 $F$。于是 $y\mapsto\min(1,\max_{j\in J}|y_j-x_j|/r_j)$ 连续，在 $x$ 为零，在 $F$ 为一。若 $J$ 为空则 $F$ 为空，取零函数即可。
