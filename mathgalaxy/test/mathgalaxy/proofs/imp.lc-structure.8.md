# 从连通 Lie 商取出向量因子，再构造相容截面
`imp.lc-structure` · 推出 · strong 边 · 根 `../`

`lem.connected-abelian-lie-coordinates` 连通交换 Lie 群的坐标 + `thm.tykhonov` Tychonoff 定理 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.abhaus-strict-exact` Hausdorff 拓扑阿贝尔群的核与余核 + `def.locally-compact-space` 局部紧空间 + `lem.zorn` Zorn 引理 + `prop.topological-group-translations` 拓扑群的平移是同胚 → `thm.lc-structure` 局部紧阿贝尔群结构定理

$A_f$ 可加，在零附近连续，故由有理数稠密性得实线性。于是 $fe_L=e_{L'}A_f$（把 $e_{L'}$ 的值视为 $L'$ 的元素），且由局部唯一性这一构造保持复合。对每个 $N$，投影 $p_N:L_N\to V$ 是开满同态。$L_N^0$ 是开子群，故 $p_N(L_N^0)$ 是 $V$ 的开子群；由 $V$ 连通，$p_N(L_N^0)=V$。取 $e_V$ 为恒等映射，因 $e_{L_N}$ 满射到 $L_N^0$，相应的实线性映射 $A_{p_N}$ 满射。

> 续见 proofs/imp.lc-structure.9.md
