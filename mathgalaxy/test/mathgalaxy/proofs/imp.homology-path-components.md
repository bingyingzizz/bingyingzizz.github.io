# 单形的像道路连通，故奇异链复形按分块分解
`imp.homology-path-components` · 推出 · strong 边 · 根 `../`

`def.singular-homology` 奇异同调群 + `def.standard-simplex` 标准单纯形 + `prop.path-components` 道路可达关系与分支的极大性 → `prop.homology-path-components` 同调的分支直和

由 `def.standard-simplex`，$\Delta^p$ 是凸集，任意两点可用线段相连，故道路连通。于是奇异单形 $\sigma:\Delta^p\to X$ 的像也道路连通。由 `prop.path-components`，它含于一个道路连通分支，从而含于唯一的一个 $X_j$。以子空间拓扑为靶时 $\sigma$ 仍连续，所以 $X$ 的奇异 $p$-单形之集是各 $X_j$ 的奇异 $p$-单形之集的不交并。按 `def.singular-homology` 得
$$S_p(X)=\bigoplus_{j\in J}S_p(X_j).$$

> 续见 proofs/imp.homology-path-components.2.md
