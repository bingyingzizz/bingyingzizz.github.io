# 先在紧探测器上转置，再检验映射空间的同胚
`imp.cg-cartesian-closed` · 推出 · strong 边 · 根 `../`

`def.compact-open-topology` 紧开拓扑 + `prop.cg-coreflective` 紧生成空间是余反射子范畴 + `prop.k-product` k-化与积 + `prop.cg-limits-colimits` 紧生成空间的极限与余极限 + `prop.cg-equivalent-conditions` 紧生成空间的等价刻画 + `prop.lch-compact-neighborhood-base` 局部紧 Hausdorff 空间的紧邻域基 + `thm.tykhonov` Tychonoff 定理 → `prop.cg-cartesian-closed` 紧生成空间是笛卡尔闭的

上述对应逐点只改变变量的分组，故与各变量的预合成、后合成交换。固定一个连续映射后，由它诱导的预合成和后合成都连续。前者将子基中的探测映射与它复合，后者对开集取原像，再施加 $k$ 函子。

> 续见 proofs/imp.cg-cartesian-closed.5.md
