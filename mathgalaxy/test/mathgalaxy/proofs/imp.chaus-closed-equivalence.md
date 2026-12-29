# 先分离等价类，再把开邻域缩为饱和开集
`imp.chaus-closed-equivalence` · 推出 · strong 边 · 根 `../`

`def.effective-equivalence` 有效等价关系 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `prop.chaus-quotient-equiv` 紧 Hausdorff 上商映射的四种说法 → `prop.chaus-closed-equivalence` 紧 Hausdorff 空间的闭等价关系商

**识别内部关系。** 对 `def.effective-equivalence` 中的条件用单点空间测试，得到连续单射 $R\to S\times S$，像是点集上的等价关系。由 `prop.compact-hausdorff-closed-map` 和 `prop.homeomorphism-criteria`，它是到闭像的同胚。反过来，闭关系本身紧 Hausdorff。对任意测试空间 $Y$，两态射 $Y\to S$ 的配对恰在它们逐点相关时唯一

> 续见 proofs/imp.chaus-closed-equivalence.2.md
