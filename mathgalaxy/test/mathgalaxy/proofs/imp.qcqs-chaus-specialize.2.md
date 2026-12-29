# 代入预拓扑斯的一般定理，再把覆盖换成自由对象
`imp.qcqs-chaus-specialize` · 推出 · strong 边 · 根 `../`

`def.chaus-pretopos` 紧 Hausdorff 空间构成预拓扑斯 + `thm.pretopos-qcqs` 预拓扑斯由拓扑斯唯一确定 + `prop.quasi-compact-properties` 拟紧的性质 + `prop.chaus-quotient-of-free` 自由紧 Hausdorff 空间的商 + `prop.free-chaus-clopen` 自由紧空间的闭开子集与基数界 + `prop.precanonical-mono-epi` 单满在层化后不变 → `thm.qcqs-chaus-equiv` 拟紧与拟紧拟分离的判据

由 `prop.quasi-compact-properties` 第 3 条，$X$ 拟紧当且仅当存在界内紧 Hausdorff 空间 $S$ 与满态射 $\underline S\to X$。由 `prop.chaus-quotient-of-free`，$S$ 是自由紧 Hausdorff 空间 $F=\beta S^{\mathrm{disc}}$ 的商，由 `prop.free-chaus-clopen`，$F$ 仍在界内。由 `prop.precanonical-mono-epi`，$\underline F\to\underline S$ 是满态射，与 $\underline S\to X$ 复合便得到来自自由对象的满态射。反向取 $S=F$ 即可。
