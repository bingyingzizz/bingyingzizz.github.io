# 比较区间长度、函数高度与每点被覆盖的次数
`imp.convergence-moving-intervals` · 推出 · strong 边 · 根 `../`

`def.uniform-convergence` 一致收敛 + `def.ae-convergence` 几乎处处收敛 + `def.almost-uniform-convergence` 近一致收敛 + `def.convergence-in-measure` 依测度收敛 + `def.convergence-modes` L¹ 收敛 + `def.integral-simple` 简单函数的积分 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `def.lp-norm` L^p 空间与（拟）范数 → `prop.convergence-counterexamples` 四个标准反例

前三列均非负，高度与区间长度的乘积为一，故 $L^1$ 范数不趋零。

**(i)** 一致范数为 $1/n$。**(ii)** 固定 $x$ 后，当 $n>x$ 时取值为零，但阈值 $1/2$ 的超水平集长度恒为一，故不依测度收敛。若可测集 $E$ 的测度小于一，则每个 $(n,n+1)$ 都含有 $E$ 外的点，函数在该点取一，故在 $E^c$ 上不一致收敛到零。这说明它不近一致收敛，取 $E=\emptyset$ 知它也不一致收敛。

> 续见 proofs/imp.convergence-moving-intervals.2.md
