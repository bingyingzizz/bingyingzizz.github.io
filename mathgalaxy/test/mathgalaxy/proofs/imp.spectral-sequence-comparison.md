# 逐页取上同调，再比较有限过滤的分次片
`imp.spectral-sequence-comparison` · 推出 · strong 边 · 根 `../`

`def.spectral-sequence-morphism` 谱序列的态射 + `def.spectral-sequence` 谱序列 + `prop.finite-filtration-comparison` 有限过滤比较 → `prop.spectral-sequence-comparison` 谱序列比较定理

**以后各页。** 设 $f_s$ 在所有位置都是同构。按 `def.spectral-sequence-morphism` 的第一条，$f_s$ 与微分交换，所以它的逆也与微分交换。于是 $f_s$ 把 $\ker d_s$ 与 $\operatorname{im}d_s$ 同构地送到另一边的核与像，并在商上诱导同构。由第二条，这个诱导态射就是 $f_{s+1}$。从 $s=r$ 开始归纳即得第一条结论。

**稳定页。** 固定两边都有稳定值的位置 $(p,q)$。取 $s\ge r$，使两边进出此处的微分从第 $s$ 页起都为零。按 `def.spectral-sequence`，两边的稳定值由逐页指定的同构等同于各自的第 $s$ 页，此时 $f_\infty^{p,q}$ 就是同构 $f_s^{p,q}$。

> 续见 proofs/imp.spectral-sequence-comparison.2.md
