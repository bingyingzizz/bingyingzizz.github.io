# 核对预拓扑斯公理，并在基数界内检验满态射
`imp.chaus-pretopos` · 推出 · strong 边 · 根 `../`

`def.pretopos` 预拓扑斯 + `prop.chaus-reflective` 紧 Hausdorff 空间的反射 + `prop.reflective-limits` 反射子范畴里的极限 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.coproduct-chaus` 紧 Hausdorff 空间的余积 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `prop.chaus-closed-equivalence` 紧 Hausdorff 空间的闭等价关系商 + `prop.chaus-quotient-equiv` 紧 Hausdorff 上商映射的四种说法 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 → `def.chaus-pretopos` 紧 Hausdorff 空间构成预拓扑斯

由闭关系商命题，商是界内紧 Hausdorff 空间。两支 $T$ 到商的映射在 $A$ 上相同，在 $T\setminus A$ 上不同，故 $f$ 不是界内满态射。反之，界内连续满射仍为其核对的余等化子，拉回后亦然。这验证了 `def.pretopos` 的全部条件。
