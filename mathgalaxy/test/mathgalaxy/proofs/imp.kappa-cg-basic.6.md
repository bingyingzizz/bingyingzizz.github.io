# 比较两族测试映射，再用紧邻域与收敛序列检验开集
`imp.kappa-cg-basic` · 推出 · strong 边 · 根 `../`

`def.kappa-compactly-generated` 界内紧生成空间 + `def.k-topology` k-开、k-闭与 k-拓扑 + `prop.cg-equivalent-conditions` 紧生成空间的等价刻画 + `prop.preimage-operations` 原像保持并、交与补 + `def.adjoint` 伴随函子 + `prop.first-countable-closure` 第一可数空间的闭包判据 → `prop.kappa-cg-basic` 界内紧生成空间的性质与判据

**第 5 条。** 设 $X$ 第一可数，$U$ 沿所有界内测试映射的原像都开，令 $A=X\setminus U$，取 $x\in\overline A$。由 `prop.first-countable-closure`，$A$ 中有序列 $(x_n)_{n\ge1}$ 收敛到 $x$。令 $N=\{0\}\cup\{1/n:n\ge1\}\subseteq\mathbb R$，它是可数的紧 Hausdorff 空间。因 $\kappa$ 不可数，$N$ 在界内。映射 $h(1/n)=x_n$、$h(0)=x$ 连续，故 $h^{-1}(A)$ 闭。它含所有 $1/n$，所以也含 $0$，即 $x\in A$。因此 $A$ 闭，$U$ 开。
