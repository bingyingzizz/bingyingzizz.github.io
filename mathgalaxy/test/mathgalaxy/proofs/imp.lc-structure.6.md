# 从连通 Lie 商取出向量因子，再构造相容截面
`imp.lc-structure` · 推出 · strong 边 · 根 `../`

`lem.connected-abelian-lie-coordinates` 连通交换 Lie 群的坐标 + `thm.tykhonov` Tychonoff 定理 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.abhaus-strict-exact` Hausdorff 拓扑阿贝尔群的核与余核 + `def.locally-compact-space` 局部紧空间 + `lem.zorn` Zorn 引理 + `prop.topological-group-translations` 拓扑群的平移是同胚 → `thm.lc-structure` 局部紧阿贝尔群结构定理

续，故由有理数稠密性得实线性。于是 $fe_L=e_{L^{\prime}}A_f$，且由局部唯一性这一构造保持复合。对每个 $N$，投影 $G/N\to V$ 是开满同态，取 $e_V$ 为恒等映射，相应线性映射的像含零的邻域。任意向量乘以充分小的正数就落在该邻域里，再利用像对数乘封闭，得到该线性映射是满射。求它的线性右逆 $s_N$，要求它们在各商映射对应的线性映射下相容。

> 续见 proofs/imp.lc-structure.7.md
