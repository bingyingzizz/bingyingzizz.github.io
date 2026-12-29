# 比较两族测试映射，再用紧邻域与收敛序列检验开集
`imp.kappa-cg-basic` · 推出 · strong 边 · 根 `../`

`def.kappa-compactly-generated` 界内紧生成空间 + `def.k-topology` k-开、k-闭与 k-拓扑 + `prop.cg-equivalent-conditions` 紧生成空间的等价刻画 + `prop.preimage-operations` 原像保持并、交与补 + `def.adjoint` 伴随函子 + `prop.first-countable-closure` 第一可数空间的闭包判据 → `prop.kappa-cg-basic` 界内紧生成空间的性质与判据

**第 1 条。** 开集沿连续映射的原像开，故 $X$ 的开集在 $kX$ 中开。按 `def.k-topology`，$kX$ 的开集沿所有紧 Hausdorff 空间的测试映射都有开原像，沿界内的测试映射也是如此，故在 $k_\kappa X$ 中开。若 $k_\kappa X=X$，夹在中间的 $kX$ 也等于 $X$，由 `prop.cg-equivalent-conditions`，$X$ 紧生成。

**第 2 条。** 由 `prop.preimage-operations`，定义中的子集族对任意并与有限交封闭，确是拓扑。由第 1 条，恒等映射 $k_\kappa X\to X$ 连续，故 $C(Y,k_\kappa X)\subseteq C(Y,X)$。

> 续见 proofs/imp.kappa-cg-basic.2.md
