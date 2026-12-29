# 取补将最大开子集化为最小闭超集
`imp.interior-laws` · 推出 · strong 边 · 根 `../`

`def.interior` 内部 + `def.closed-set` 闭集与闭包 + `def.topology` 拓扑空间与开集 → `prop.interior-laws` 内部与闭包的对偶

开集的任意并仍开，所以 $\mathring A$ 开且包含每个含于 $A$ 的开集，从而是最大的一个，开集判据随即成立。取补反转包含关系并交换开闭，因此 $X\setminus\mathring A$ 是包含 $X\setminus A$ 的最小闭集，即其闭包。代入边界定义便得交集公式。最后，$\mathring A\cap\mathring B$ 开且含于 $A\cap B$，而每个含于 $A\cap B$ 的开集都同时含于两内部，故此交正是 $A\cap B$ 的内部。
