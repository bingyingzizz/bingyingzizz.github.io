# 核对预拓扑斯公理，并在基数界内检验满态射
`imp.chaus-pretopos` · 推出 · strong 边 · 根 `../`

`def.pretopos` 预拓扑斯 + `prop.chaus-reflective` 紧 Hausdorff 空间的反射 + `prop.reflective-limits` 反射子范畴里的极限 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.coproduct-chaus` 紧 Hausdorff 空间的余积 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `prop.chaus-closed-equivalence` 紧 Hausdorff 空间的闭等价关系商 + `prop.chaus-quotient-equiv` 紧 Hausdorff 上商映射的四种说法 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 → `def.chaus-pretopos` 紧 Hausdorff 空间构成预拓扑斯

还须检验界内满态射必为满射。若 $f:S\to T$ 不满，由 `prop.compact-hausdorff-closed-map` 其像 $A$ 闭，再由 `prop.compact-basic-operations`，$A$ 紧。把 $T\sqcup T$ 的两份 $A$ 逐点识别，所得关系是对角线与两个交叉方向的 $A$ 的对角副本之并，各项均紧且闭。

> 续见 proofs/imp.chaus-pretopos.9.md
