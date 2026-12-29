# 先在紧探测器上转置，再检验映射空间的同胚
`imp.cg-cartesian-closed` · 推出 · strong 边 · 根 `../`

`def.compact-open-topology` 紧开拓扑 + `prop.cg-coreflective` 紧生成空间是余反射子范畴 + `prop.k-product` k-化与积 + `prop.cg-limits-colimits` 紧生成空间的极限与余极限 + `prop.cg-equivalent-conditions` 紧生成空间的等价刻画 + `prop.lch-compact-neighborhood-base` 局部紧 Hausdorff 空间的紧邻域基 + `thm.tykhonov` Tychonoff 定理 → `prop.cg-cartesian-closed` 紧生成空间是笛卡尔闭的

复合 $S\times T\to X\boxtimes Y\to Z$ 连续。使 $\{s\}\times T$ 全部映入 $V$ 的 $s$ 构成开集，因为可用有限个开矩形覆盖每个这样的紧片。因此 $\hat f a$ 连续，由紧生成性与余反射得 $\hat f:X\to[Y,Z]$ 连续。

> 续见 proofs/imp.cg-cartesian-closed.3.md
