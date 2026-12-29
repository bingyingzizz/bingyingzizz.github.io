# 先在紧探测器上转置，再检验映射空间的同胚
`imp.cg-cartesian-closed` · 推出 · strong 边 · 根 `../`

`def.compact-open-topology` 紧开拓扑 + `prop.cg-coreflective` 紧生成空间是余反射子范畴 + `prop.k-product` k-化与积 + `prop.cg-limits-colimits` 紧生成空间的极限与余极限 + `prop.cg-equivalent-conditions` 紧生成空间的等价刻画 + `prop.lch-compact-neighborhood-base` 局部紧 Hausdorff 空间的紧邻域基 + `thm.tykhonov` Tychonoff 定理 → `prop.cg-cartesian-closed` 紧生成空间是笛卡尔闭的

先设 $X,Y,Z$ 紧生成。记 $A\boxtimes B=k(A\times B)$，$[A,B]=kC(A,B)$。先证明映射集的自然双射。给定 $f:X\boxtimes Y\to Z$，固定一变量的切片连续，因为源紧生成，故到普通积的连续切片映射可提升到 $k$-积。为检验转置 $\hat f:X\to C(Y,Z)$ 连续，取紧 Hausdorff 探测 $a:S\to X$，再取子基所用的紧 Hausdorff 探测 $b:T\to Y$ 和开集 $V\subseteq Z$。由 `thm.tykhonov`，$S\times T$ 紧，且分量分离异点，故它也是紧 Hausdorff 空间。于是

> 续见 proofs/imp.cg-cartesian-closed.2.md
