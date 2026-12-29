# 局部有限加细、半空间上的鼓包与按原指标归并
`imp.mf-smooth-partition-unity` · 推出 · strong 边 · 根 `../`

`thm.urysohn-metrization` Урысон 度量化定理 + `prop.metrizable-normal` 可度量化空间的性质 + `def.partition-of-unity` 单位分解 + `lem.shrink` 收缩引理 + `prop.locally-finite-closure` 局部有限族的闭包公式 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.compact-basic-operations` 紧性的基本操作 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `def.exp-function` 指数函数 + `prop.exp-properties` 指数函数的加法公式与复导数 → `thm.smooth-partition-unity` 光滑单位分解

**局部构造。** 在 $Z_i$ 的坐标中，对紧集 $K_i=\overline{V_i'}$ 的每点选半径 $s>0$，使同心半径 $2s$ 的闭球仍在 $V_i$ 的像内。由紧性取有限个半径为各自 $s$ 的小球覆盖 $K_i$ 的像。对每个小球，用相应半径 $2s$ 的鼓包，拉回坐标域后在域外补零。其支撑落在大闭球的逆像内。该逆像是含于 $V_i$ 的紧闭集，故

> 续见 proofs/imp.mf-smooth-partition-unity.10.md
