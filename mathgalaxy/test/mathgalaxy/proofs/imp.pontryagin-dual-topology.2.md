# 用紧集控制乘法，用单位小弧识别平凡特征标
`imp.pontryagin-dual-topology` · 推出 · strong 边 · 根 `../`

`prop.compact-open-discrete` 离散时函数空间是积 + `thm.tykhonov` Tychonoff 定理 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.circle-group-quotient` 圆群的指数商表示 + `prop.topo-ab-hom-compact-open` 连续同态空间的拓扑群结构 → `lem.pontryagin-dual-topology` 紧开拓扑与对偶群

**离散与紧。** 若 $A$ 离散，由 `prop.compact-open-discrete`，紧开拓扑就是逐点收敛拓扑。由 `thm.tykhonov`，$\mathbb T^A$ 紧。每个条件 $\chi(x+y)=\chi(x)\chi(y)$ 都是到 Hausdorff 圆群的两个连续映射的等值条件，故 $\widehat A$ 是闭子群，从而紧。

取开弧 $U=\{e^{2\pi it}: |t|<1/4\}$。它不含非平凡子群，因为当 $0<|t|<1/4$ 时，取最小正整数 $n$ 使 $n|t|\ge 1/4$，就有 $n|t|<1/2$，相应的 $n$ 次幂已在弧外。若 $A$ 紧，则 $[A,U]$ 只含平凡特征标。平移给出每个单点都是开集。
