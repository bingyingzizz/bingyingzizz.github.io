# 先分离等价类，再把开邻域缩为饱和开集
`imp.chaus-closed-equivalence` · 推出 · strong 边 · 根 `../`

`def.effective-equivalence` 有效等价关系 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `prop.chaus-quotient-equiv` 紧 Hausdorff 上商映射的四种说法 → `prop.chaus-closed-equivalence` 紧 Hausdorff 空间的闭等价关系商

**商的分离性。** 记两投影为 $p_1,p_2$。若 $C\subseteq S$ 闭，则其饱和
$$q^{-1}(q(C))=p_2(p_1^{-1}(C))$$
闭，因为 $R$ 紧而 $S$ 是 Hausdorff 空间，由 `prop.compact-hausdorff-closed-map`，$p_2$ 是闭映射。由商拓扑，$q(C)$ 闭，所以 $q$ 是闭映射。特别地，每个等价类作为单点的饱和是闭集。由 `prop.compact-hausdorff-normal`，两个不同

> 续见 proofs/imp.chaus-closed-equivalence.4.md
