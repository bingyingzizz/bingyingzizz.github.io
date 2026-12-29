# 代入预拓扑斯的一般定理，再把覆盖换成自由对象
`imp.qcqs-chaus-specialize` · 推出 · strong 边 · 根 `../`

`def.chaus-pretopos` 紧 Hausdorff 空间构成预拓扑斯 + `thm.pretopos-qcqs` 预拓扑斯由拓扑斯唯一确定 + `prop.quasi-compact-properties` 拟紧的性质 + `prop.chaus-quotient-of-free` 自由紧 Hausdorff 空间的商 + `prop.free-chaus-clopen` 自由紧空间的闭开子集与基数界 + `prop.precanonical-mono-epi` 单满在层化后不变 → `thm.qcqs-chaus-equiv` 拟紧与拟紧拟分离的判据

取 $\mathcal C$ 为界内紧 Hausdorff 空间范畴的小骨架。由 `def.chaus-pretopos`，它是小预拓扑斯，满态射恰为连续满射。因此它的预标准拓扑就是定义凝聚态集所用的有限联合满射拓扑，$\mathbf{Sh}(\mathcal C)=\mathrm{Cond}_\kappa$，而 $S$ 的可表示层就是 $\underline S$。由 `thm.pretopos-qcqs`，$S\mapsto\underline S$ 给出 $\mathbf{CHaus}_\kappa$ 与拟紧拟分离凝聚态集的满子范畴之间的等价。

> 续见 proofs/imp.qcqs-chaus-specialize.2.md
