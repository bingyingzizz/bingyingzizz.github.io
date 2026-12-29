# 在预层中逐点计算并比较
`imp.constant-sheaf-preserves-limits` · 推出 · strong 边 · 根 `../`

`thm.presheaf-limits-colimits` 预层范畴的极限与余极限 + `prop.constant-sheaf-top` 拓扑空间上的常层就是离散空间的层 + `thm.sheafification` 层化 + `def.constant-presheaf` 常预层 + `def.constant-sheaf` 常层 → `prop.constant-sheaf-preserves-limits` 常层函子保有限极限

无限极限一般不保。取 Cantor 空间 $S=\{0,1\}^{\mathbb N}$ 上的层，$E_n=\{0,1\}^n$，过渡映射截断坐标。在开集景上，同 `prop.constant-sheaf-top` 的局部论证，局部常值映射构成层，且每个这样的映射局部来自常值映射，故这就是常预层的层化。各投影 $S\to E_n$ 是相容的局部常值映射，但唯一同时提升它们的集合映射 $S\to\varprojlim_nE_n$ 是恒等，因每个基本邻域只限制有限个坐标，故 $S$ 无孤立点，恒等映射不局部常值。
