# 比较唯一的非平凡左、右陪集
`imp.index-two-subgroup-normal` · 推出 · strong 边 · 根 `../`

`def.normal-subgroup` 正规子群 + `prop.coset-partition` 左右陪集的划分与对应 + `def.subgroup-index` 子群指数 → `lem.index-two-subgroup-normal` 指数为二的子群正规

由子群指数的定义，左陪集恰有两个。根据左右陪集的划分与对应，右陪集也恰有两个。对 $g\in H$，有 $gH=H=Hg$；对 $g\notin H$，两者分别是唯一一个不等于 $H$ 的左、右陪集，故都等于 $G\setminus H$。于是对每个 $g\in G$ 有 $gH=Hg$，即 $H\trianglelefteq G$。$\square$
