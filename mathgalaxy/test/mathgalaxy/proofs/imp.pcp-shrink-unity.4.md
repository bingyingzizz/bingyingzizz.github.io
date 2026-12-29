# 在局部有限加细上构造权函数，并由正值集恢复加细
`imp.pcp-shrink-unity` · 推出 · strong 边 · 根 `../`

`thm.paracompact-hausdorff-normal` 仿紧 Hausdorff 空间正规 + `prop.normal-partition-unity` 正规性与单位分解 + `prop.locally-finite-closure` 局部有限族的闭包公式 + `def.partition-of-unity` 单位分解 + `def.t1-space` T1 空间 + `def.paracompact` 仿紧空间 + `ax.choice` 选择公理 → `prop.paracompact-partition-unity` 仿紧性与单位分解

**由单位分解证明仿紧性和 Hausdorff 性。** 对任意开覆盖 $(U_j)$ 取从属单位分解 $(\sigma_j)$。由连续性，正值集 $\{\sigma_j>0\}$ 都是开集，因权函数非负且和为一而覆盖 $X$。每个正值集包含于相应支撑，故它们构成局部有限开加细，$X$ 仿紧。特别地，每个局部有限开覆盖也有从属单位分解，故由 `prop.normal-partition-unity` 得 $X$ 正规。由 $T_1$ 条件，两个不同的单点是互不相交的闭集，可以用不交开邻域分离，故 $X$ 是 Hausdorff 空间。
