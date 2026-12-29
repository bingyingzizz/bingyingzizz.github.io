# 比较两族测试映射，再用紧邻域与收敛序列检验开集
`imp.kappa-cg-basic` · 推出 · strong 边 · 根 `../`

`def.kappa-compactly-generated` 界内紧生成空间 + `def.k-topology` k-开、k-闭与 k-拓扑 + `prop.cg-equivalent-conditions` 紧生成空间的等价刻画 + `prop.preimage-operations` 原像保持并、交与补 + `def.adjoint` 伴随函子 + `prop.first-countable-closure` 第一可数空间的闭包判据 → `prop.kappa-cg-basic` 界内紧生成空间的性质与判据

现设 $Y$ 界内紧生成，$f:Y\to X$ 连续，$U$ 在 $k_\kappa X$ 中开。对每个界内测试映射 $g:S\to Y$，刚才已证 $fg:S\to k_\kappa X$ 连续，故 $g^{-1}(f^{-1}(U))$ 开。因 $k_\kappa Y=Y$，$f^{-1}(U)$ 开。这就证明 $C(Y,k_\kappa X)=C(Y,X)$。取 $Y=k_\kappa X'$，可知连续映射 $X'\to X$ 在同一底集映射下给出连续映射 $k_\kappa X'\to k_\kappa X$，故 $k_\kappa$ 是函子。上述等式对两个变量自然，按 `def.adjoint` 就是所说的伴随。

> 续见 proofs/imp.kappa-cg-basic.4.md
