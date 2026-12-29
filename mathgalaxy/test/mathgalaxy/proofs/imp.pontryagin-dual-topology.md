# 用紧集控制乘法，用单位小弧识别平凡特征标
`imp.pontryagin-dual-topology` · 推出 · strong 边 · 根 `../`

`prop.compact-open-discrete` 离散时函数空间是积 + `thm.tykhonov` Tychonoff 定理 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.circle-group-quotient` 圆群的指数商表示 + `prop.topo-ab-hom-compact-open` 连续同态空间的拓扑群结构 → `lem.pontryagin-dual-topology` 紧开拓扑与对偶群

**拓扑群结构。** 由 `prop.circle-group-quotient`，圆群紧 Hausdorff；由 `prop.topo-ab-hom-compact-open`，圆群值的连续同态空间是 Hausdorff 拓扑阿贝尔群，预合成连续。

**函子与积。** 由于 $A,B$ Hausdorff，此处紧开拓扑也能用紧子集检验，记 $[C,U]=\{\chi:\chi(C)\subseteq U\}$。将乘积群的特征标限制到两个因子，逆映射为 $(\chi,\psi)\mapsto\chi\circ p_A\cdot\psi\circ p_B$，其中 $p_A,p_B$ 为投影。两方向都由连续预合成与乘法构成。

> 续见 proofs/imp.pontryagin-dual-topology.2.md
