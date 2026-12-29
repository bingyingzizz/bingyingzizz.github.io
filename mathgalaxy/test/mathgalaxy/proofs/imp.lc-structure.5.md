# 从连通 Lie 商取出向量因子，再构造相容截面
`imp.lc-structure` · 推出 · strong 边 · 根 `../`

`lem.connected-abelian-lie-coordinates` 连通交换 Lie 群的坐标 + `thm.tykhonov` Tychonoff 定理 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.abhaus-strict-exact` Hausdorff 拓扑阿贝尔群的核与余核 + `def.locally-compact-space` 局部紧空间 + `lem.zorn` Zorn 引理 + `prop.topological-group-translations` 拓扑群的平移是同胚 → `thm.lc-structure` 局部紧阿贝尔群结构定理

**相容截面。** 对这些商群之间的连续同态 $f:L\to L^{\prime}$，在原点附近取 $e_{L^{\prime}}^{-1}fe_L$。它在充分小的球内局部可加，因为加法两边的像相同且都在坐标单射域内。记此局部映射为 $a$，令 $A_f(x)=n a(x/n)$，其中 $n$ 充分大。改用两个可选整数的乘积，用局部可加性沿线段逐次相加，便知结果与选择无关。取共同的 $n$ 可知 $A_f$ 可加，在零附近连

> 续见 proofs/imp.lc-structure.6.md
