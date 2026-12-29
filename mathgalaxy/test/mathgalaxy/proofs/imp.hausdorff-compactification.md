# 取方体中像的闭包
`imp.hausdorff-compactification` · 推出 · strong 边 · 根 `../`

`prop.tychonoff-cube` 完全正则空间的方体嵌入判据 + `thm.tykhonov` Tychonoff 定理 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `lem.urysohn` Урысон 引理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `prop.hausdorff-compactification` Hausdorff 紧化的存在判据

由`prop.tychonoff-cube`，完全正则空间可嵌入单位区间的乘积。由`cor.heine-borel`，单位区间紧，乘积由`thm.tykhonov`紧，且不同点可由一个坐标上的不交开邻域分开。因此像的闭包紧且 Hausdorff，给出紧化。反之，若存在 Hausdorff 紧化，由 `prop.compact-hausdorff-normal`，该紧化正规，特别地单点闭。由`lem.urysohn`，可用连续函数分开点与不含该点的闭集，所以该紧化完全正则，能嵌入方体。限制嵌入到原空间，再用方体判据即得完全正则。
