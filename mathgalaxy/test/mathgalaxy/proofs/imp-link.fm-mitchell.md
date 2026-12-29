# 以全忠实取回提升和正合性
`imp-link.fm-mitchell` · 推出 · strong 边 · 根 `../`

`thm.freyd-mitchell` Freyd–Mitchell 嵌入定理 + `def.projective-object` 投射 / 内射对象 + `prop.image-kernel-cokernel` 像就是余核的核 + `def.exact-functor` 正合函子 + `def.ff-faithful` 忠实 / 满 / 全忠实 + `def.mono` 单态射与满态射 → `prop.mitchell-exactness` 嵌入定理的细化

由 `thm.freyd-mitchell`，$E$ 全忠实且正合，故保持核、余核和短正合列。正合函子按 `def.exact-functor` 保持有限极限和有限余极限。由 `prop.image-kernel-cokernel`，像是余核的核，所以也被保持。

若 $EP$ 投射，给定满态射 $q:B\to C$ 和 $f:P\to C$，则 $E(q)$ 满，故 $E(f)$ 可沿它提升。由满性，提升等于某个 $E(g)$。由忠实性，$qg=f$，所以 $P$ 投射。若 $EI$ 内射，将单态射与到 $I$ 的箭头送入模范畴，延拓后同样用满性取回延拓箭头，再用忠实性验证等式。
