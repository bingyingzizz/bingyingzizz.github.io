# 用拉回验证换卡相容性，用截断函数证明唯一性
`dep.mf3-dm-pullback` · 推出 · strong 边 · 根 `../`

`prop.exterior-derivative-laws` 欧氏开集上的外微分运算律 + `prop.pullback-forms` 拉回（开集间） + `def.exterior-derivative-manifold` 流形上的外微分 + `thm.smooth-partition-unity` 光滑单位分解 → `prop.exterior-derivative-manifold` 外微分的良定性与运算律

**带边情形。** 在半空间的相对开集内，形式系数与换卡映射按定义逐点有光滑延拓；不同延拓的各阶导数由内部的相等及连续性在边界也相等。因此上述局部公式与换卡相容性成立到边界。全局唯一性可先在每个内点用支撑在内点坐标球内的光滑截断函数验证（欧氏球内取光滑截断，再零延拓）；两种算子的输出皆光滑，正维带边流形的内部稠密，故等式延至边界。零维时外微分全为零。

> 拉回处理重叠处的相容性，光滑截断函数用于证明全局算子的局部性。
