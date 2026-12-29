# 在乘积中逐箭头施加闭条件
`imp.chaus-limits` · 推出 · strong 边 · 根 `../`

`def.chaus` 紧 Hausdorff 空间范畴 + `prop.limit-construction` 极限的构造 + `prop.product-continuity` 积拓扑的坐标判据 + `prop.subspace-continuity` 子空间拓扑的映射判据 + `prop.compact-basic-operations` 紧性的基本操作 + `thm.tykhonov` Tychonoff 定理 → `prop.chaus-limits` 紧 Hausdorff 空间的小极限

由 Tychonoff 定理，$P$ 紧。异点可在一个坐标上分开，故 $P$ 是 Hausdorff 空间。空图时 $P$ 为单点。对每支箭头 $a$，若 $D(a)(x_i)\ne x_j$，取这两个值的不交开邻域，它们在两个连续映射下的原像之交是避开相等集的开邻域，所以上述条件定义闭集。$L$ 是这些闭集的交，由 `prop.compact-basic-operations` 知它紧，作为子空间也仍是 Hausdorff 空间。$\mathbf{CHaus}$ 是 $\mathbf{Top}$ 的满子范畴，所以 $L$ 也是其中的极限。

纤维积可直接用两因子积中两个像相等的条件表示，第三个坐标由公共像唯一确定。
