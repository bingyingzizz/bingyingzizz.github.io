# 用陪集覆盖与紧性
`imp.compact-group-open-subgroup` · 推出 · strong 边 · 根 `../`

`def.compact` 紧 + `def.subgroup` 子群 + `prop.topological-group-translations` 拓扑群的平移是同胚 + `def.subgroup-index` 子群指数 + `prop.open-subgroup-closed` 开子群必为闭子群 → `prop.compact-group-open-subgroup` 紧群的开子群判据

左陪集 $gH$ 是 $H$ 在左平移 $L_g$ 下的像。由 `prop.topological-group-translations`，$L_g$ 是同胚，所以 $H$ 开时每个左陪集都开，$H$ 闭时每个左陪集都闭。

若 $H$ 开，则全部左陪集是覆盖 $G$ 的两两不交开集。由紧性，其中有限个已覆盖 $G$，而各陪集非空且两两不交，所以陪集只有有限个，即指数有限。由 `prop.open-subgroup-closed`，$H$ 闭。

反之若 $H$ 闭且指数有限，则其余有限多个陪集之并闭，$H$ 是它的补集，故开。∎
