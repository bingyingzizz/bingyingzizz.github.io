# 用 Yoneda 检验单态射，用逐点推出检验满态射
`imp.presheaf-mono` · 推出 · strong 边 · 根 `../`

`lem.yoneda` 米田引理 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 → `lem.presheaf-mono-pointwise` 预层态射的单满按点检验

自然变换按分量复合，故各分量都单射时可左消，各分量都满射时可右消。

反之，若 $\varphi$ 是单态射，则从可表示预层 $h_X$ 出发的态射与 $\varphi$ 后复合给出单射。由米田引理的自然性，这个单射正对应于 $\varphi_X$。

> 续见 proofs/imp.presheaf-mono.2.md
