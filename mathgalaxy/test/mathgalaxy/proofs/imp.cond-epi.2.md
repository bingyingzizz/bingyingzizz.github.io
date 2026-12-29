# 合并局部提升后沿自由对象的截面拉回
`imp.cond-epi` · 推出 · strong 边 · 根 `../`

`prop.free-chaus-clopen` 自由紧空间的闭开子集与基数界 + `prop.sheaf-epi-criterion` 满态射的局部判据 + `prop.free-projective` 自由紧 Hausdorff 空间的投射性 + `prop.chaus-quotient-of-free` 自由紧 Hausdorff 空间的商 + `prop.condensed-criterion` 凝聚态集的刻画 → `prop.cond-epi` 凝聚态集满态射的判据

升 $y$。
反之，任取 $y\in Y(S)$，由 `prop.free-chaus-clopen`，$F=\beta(S^{\mathrm{disc}})$ 的基数仍小于测试界。用自由空间满射 $F\to S$ 覆盖 $S$。按假设，$y$ 拉到 $F$ 后可提升，所以 $p$ 局部可提升，因而满。

> 「满 = 局部满 = 局部可提升」是层论里的通用逻辑；而自由紧 Hausdorff 空间在 $\mathbf{CHaus}$ 中投射，所以有限覆盖上的提升可以沿截面拉回成整个 $F$ 上的提升 —— 这就是为什么探针只需要自由对象。
