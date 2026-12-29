# 沿单生成塔计数，用首步的等号条件刻画可分性
`imp.embedding-count-separable` · 推出 · strong 边 · 根 `../`

`lem.simple-embedding-count` 单扩张的嵌入个数 + `lem.minimal-polynomial-base-change` 扩大基域后的极小多项式 + `thm.tower-degree` 有限扩张的塔式次数公式 + `thm.finite-extension-characterization` 有限扩张的刻画 + `thm.poly-ufd` K[x] 是唯一分解整环 + `def.separable-element` 可分代数元 + `def.separable-extension` 可分扩张 + `def.separable-irreducible-polynomial` 可分不可约多项式 → `thm.embedding-count-separable` 嵌入个数与可分性

**从 3 到 1。** 若扩张可分，则起初选取的有限生成元都在 $F$ 上可分。

> 结论：设 $K/F$ 是有限扩张。对任意扩域 $M/F$，有 $\lvert\operatorname{Hom}_F(K,M)\rvert\le [K:F]$。若 $K$ 中每个元素在 $F$ 上的极小多项式都在 $M$ 中分裂，则以下三条等价。

1. $K$ 在 $F$ 上由有限个在 $F$ 上可分的元素生成。
2. $\lvert\operatorname{Hom}_F(K,M)\rvert=[K:F]$。
3. $K/F$ 是可分扩张。
