# 核对预拓扑斯公理，并在基数界内检验满态射
`imp.chaus-pretopos` · 推出 · strong 边 · 根 `../`

`def.pretopos` 预拓扑斯 + `prop.chaus-reflective` 紧 Hausdorff 空间的反射 + `prop.reflective-limits` 反射子范畴里的极限 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.coproduct-chaus` 紧 Hausdorff 空间的余积 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `prop.chaus-closed-equivalence` 紧 Hausdorff 空间的闭等价关系商 + `prop.chaus-quotient-equiv` 紧 Hausdorff 上商映射的四种说法 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 → `def.chaus-pretopos` 紧 Hausdorff 空间构成预拓扑斯

**关系与满态射。** 由 `prop.chaus-closed-equivalence`，每个内部等价关系是其商映射的核对，商映射经任意拉回仍为核对的余等化子。由 `prop.chaus-quotient-equiv`，满态射恰为连续满射，它们经拉回仍满射，故是万有正则满态射。

> 续见 proofs/imp.chaus-pretopos.7.md
