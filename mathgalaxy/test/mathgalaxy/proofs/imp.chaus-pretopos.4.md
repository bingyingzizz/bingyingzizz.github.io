# 核对预拓扑斯公理，并在基数界内检验满态射
`imp.chaus-pretopos` · 推出 · strong 边 · 根 `../`

`def.pretopos` 预拓扑斯 + `prop.chaus-reflective` 紧 Hausdorff 空间的反射 + `prop.reflective-limits` 反射子范畴里的极限 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.coproduct-chaus` 紧 Hausdorff 空间的余积 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `prop.chaus-closed-equivalence` 紧 Hausdorff 空间的闭等价关系商 + `prop.chaus-quotient-equiv` 紧 Hausdorff 上商映射的四种说法 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 → `def.chaus-pretopos` 紧 Hausdorff 空间构成预拓扑斯

**有限余积。** 由 `prop.coproduct-chaus` 迭代并取空空间作始对象，有限余积就是拓扑不交并。各分支含入是单态射，不同分支的纤维积为空。给定一族映射 $S_i\to B$ 和任意 $T\to B$，令 $P=(\coprod_i S_i)\times_B T$。沿投影 $P\to\coprod_i S_i$ 取各分支的原

> 续见 proofs/imp.chaus-pretopos.5.md
