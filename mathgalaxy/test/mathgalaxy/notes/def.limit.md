# 极限/余极限　`def.limit`　·　说明
根 `../`

锥之间的态射是使每个投影三角形交换的顶点间态射。因此，极限的泛性质正是要求极限锥成为锥范畴的终对象。两个极限锥之间唯一相容的同构见 `prop.limit-cone-unique`。

指标范畴的不同形状给出常见的特例。空图给出终对象与始对象，见 `def.final-initial`。离散范畴给出积与余积，见 `def.product`。一对平行态射给出等化子与余等化子，见 `def.equalizer`。图 $X_1\to X_0\leftarrow X_2$ 的极限是纤维积，见 `def.fibered-product`。

这里的极限与分析中的极限是两个概念。数列极限 `def.sequence-limit`、函数极限 `def.function-limit` 与网的收敛 `def.topological-convergence` 由距离或拓扑规定，这里的极限由泛性质规定。二者在单调情形有联系，有上界的递增实数列看作偏序集中的图时，其余极限就是数列极限，见 `prop.poset-limit-join`。
