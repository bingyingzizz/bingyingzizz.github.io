# 先在紧探测器上转置，再检验映射空间的同胚
`imp.cg-cartesian-closed` · 推出 · strong 边 · 根 `../`

`def.compact-open-topology` 紧开拓扑 + `prop.cg-coreflective` 紧生成空间是余反射子范畴 + `prop.k-product` k-化与积 + `prop.cg-limits-colimits` 紧生成空间的极限与余极限 + `prop.cg-equivalent-conditions` 紧生成空间的等价刻画 + `prop.lch-compact-neighborhood-base` 局部紧 Hausdorff 空间的紧邻域基 + `thm.tykhonov` Tychonoff 定理 → `prop.cg-cartesian-closed` 紧生成空间是笛卡尔闭的

反向给定这样的 $\hat f$，对任意紧 Hausdorff 探测 $(a,b):S\to X\times Y$，预合成 $b$ 给出连续映射 $C(Y,Z)\to C(S,Z)$，这是子基定义的直接结果。求值 $C(S,Z)\times S\to Z$ 连续：若 $u(s)\in V$，由 `prop.lch-compact-neighborhood-base` 取 $s$ 的紧邻域 $K\subseteq u^{-1}(V)$，限制函数把 $K$ 映入 $V$，并限制点落在 $K$ 的内部即可。故 $s\mapsto\hat f(a(s))(b(s))$ 连续，得到所需反转置。

> 续见 proofs/imp.cg-cartesian-closed.4.md
