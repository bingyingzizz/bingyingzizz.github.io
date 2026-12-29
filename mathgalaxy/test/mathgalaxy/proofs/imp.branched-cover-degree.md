# 用紧性统一缩小目标圆盘，再由连通性得到常数
`imp.branched-cover-degree` · 推出 · strong 边 · 根 `../`

`prop.ramification-local-form` 分歧指数的局部标准形 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `def.covering-space` 覆叠空间 → `prop.branched-cover-degree` 分支覆盖的次数与纤维重数

**有限性与满射。** 由 `prop.ramification-local-form`，每点有一个邻域，$p$ 在其中是幂映射，且至多有一个分歧点。$Y$ 紧，取有限子覆盖便知分歧点有限。幂映射是开映射，故 $p$ 是开映射。由 `prop.compact-hausdorff-closed-map` 它也是闭映射，所以像既开又闭。$X$ 连通，故像为整个 $X$。每条纤维是紧空间中的闭集，由 `prop.compact-basic-operations` 它紧。幂映射只在原点取零值，故纤维离散，因而有限。

> 续见 proofs/imp.branched-cover-degree.2.md
