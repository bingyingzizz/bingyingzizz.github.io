# 先在紧探测器上转置，再检验映射空间的同胚
`imp.cg-cartesian-closed` · 推出 · strong 边 · 根 `../`

`def.compact-open-topology` 紧开拓扑 + `prop.cg-coreflective` 紧生成空间是余反射子范畴 + `prop.k-product` k-化与积 + `prop.cg-limits-colimits` 紧生成空间的极限与余极限 + `prop.cg-equivalent-conditions` 紧生成空间的等价刻画 + `prop.lch-compact-neighborhood-base` 局部紧 Hausdorff 空间的紧邻域基 + `thm.tykhonov` Tychonoff 定理 → `prop.cg-cartesian-closed` 紧生成空间是笛卡尔闭的

最后，对任意紧生成空间 $W$，连续映射 $W\to[X\boxtimes Y,Z]$ 由刚证的双射对应于 $W\boxtimes(X\boxtimes Y)\to Z$。由 `prop.cg-limits-colimits` 中的范畴积泛性质，源典范同胚于 $(W\boxtimes X)\boxtimes Y$。再转置两次即得 $W\to[X,[Y,Z]]$。对应对 $W$ 自然，取两边对象的恒等映射便给出互逆连续映射。

> 续见 proofs/imp.cg-cartesian-closed.6.md
