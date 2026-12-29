# 比较两族测试映射，再用紧邻域与收敛序列检验开集
`imp.kappa-cg-basic` · 推出 · strong 边 · 根 `../`

`def.kappa-compactly-generated` 界内紧生成空间 + `def.k-topology` k-开、k-闭与 k-拓扑 + `prop.cg-equivalent-conditions` 紧生成空间的等价刻画 + `prop.preimage-operations` 原像保持并、交与补 + `def.adjoint` 伴随函子 + `prop.first-countable-closure` 第一可数空间的闭包判据 → `prop.kappa-cg-basic` 界内紧生成空间的性质与判据

设 $S$ 是界内紧 Hausdorff 空间，$f:S\to X$ 连续。按定义，$k_\kappa X$ 的开集沿 $f$ 的原像开，故 $f:S\to k_\kappa X$ 也连续。所以 $X$ 与 $k_\kappa X$ 有相同的界内测试映射，从而 $k_\kappa(k_\kappa X)=k_\kappa X$。用 $S$ 的恒等映射作测试，便知 $S$ 界内紧生成。

> 续见 proofs/imp.kappa-cg-basic.3.md
