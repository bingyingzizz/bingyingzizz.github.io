# 闭子集紧，连续像紧，再用 Hausdorff 性
`imp.compact-hausdorff-closed-map` · 推出 · strong 边 · 根 `../`

`def.closed-map` 闭映射 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 → `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射

任取闭集 $F\subseteq X$。由 `prop.compact-basic-operations`，紧空间 $X$ 的闭子空间 $F$ 紧，限制映射 $f|_F:F\to Y$ 的像 $f(F)$ 也紧。由 `prop.hausdorff-compact-closed`，$f(F)$ 在 Hausdorff 空间 $Y$ 中闭。$F$ 是任意闭集，所以 $f$ 是闭映射。
