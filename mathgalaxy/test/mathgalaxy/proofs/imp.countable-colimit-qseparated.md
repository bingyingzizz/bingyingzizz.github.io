# 紧子集落在某一层
`imp.countable-colimit-qseparated` · 推出 · strong 边 · 根 `../`

`prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `prop.compact-basic-operations` 紧性的基本操作 + `lem.qseparated-ind-inclusions` 拟分离即含入的滤过余极限 + `prop.cond-filtered-colimit` 凝聚态集的滤过余极限 → `prop.countable-colimit-qseparated` 可数递增余极限是拟分离的

各 $S_n$ 紧，后续各层 Hausdorff，故 $S_n$ 在后续各层中是闭子空间。任意 $S_n$ 中的闭集与每一层的交都闭，故按最终拓扑它在 $X$ 中闭。因此 $S_n$ 带有子空间拓扑。

若紧子集 $K\subset X$ 不落在任何一层，递归取严格递增的 $n_j$，使 $S_{n_j}$ 包含先前所选各点，再取 $x_j\in K\setminus S_{n_j}$。所得点互异，且任意子集与每一层交于有限集，故在 $X$ 中闭。于是 $K$ 含无限闭离散子空间，矛盾。

> 续见 proofs/imp.countable-colimit-qseparated.2.md
