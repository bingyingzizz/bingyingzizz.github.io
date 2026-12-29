# 先分离等价类，再把开邻域缩为饱和开集
`imp.chaus-closed-equivalence` · 推出 · strong 边 · 根 `../`

`def.effective-equivalence` 有效等价关系 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `prop.chaus-quotient-equiv` 紧 Hausdorff 上商映射的四种说法 → `prop.chaus-closed-equivalence` 紧 Hausdorff 空间的闭等价关系商

的类有不交的开邻域 $U,V$。开集 $Q\setminus q(S\setminus U)$ 与 $Q\setminus q(S\setminus V)$ 分别包含对应的商点，原像分别包含于 $U,V$，故不交。于是 $Q$ 是 Hausdorff 空间，且作为 $S$ 的连续像仍紧。

> 续见 proofs/imp.chaus-closed-equivalence.5.md
