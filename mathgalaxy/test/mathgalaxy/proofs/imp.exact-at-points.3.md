# 从两端的消去律和中间的像核相等推出正合性
`imp.exact-at-points` · 推出 · strong 边 · 根 `../`

`def.exact-sequence` 一般正合列 + `def.abelian-category` 阿贝尔范畴 + `def.kernel-cokernel` 核与余核 + `prop.equalizer-mono` 等化子是单态射，余等化子是满态射 + `prop.image-kernel-cokernel` 像就是余核的核 → `prop.exact-at-points` 短正合列的逐项判据

若中间和右端同时正合，则 $p$ 是 $\ker p$ 的余核，也就是 $\operatorname{im}i$ 的余核。事实上，$ui=0$ 当且仅当 $i$ 经 $\ker u$ 分解，也就当且仅当 $u$ 在 $\operatorname{im}i$ 上为零。因此 $p$ 是 $i$ 的余核。反过来，若 $p$ 是 $i$ 的余核，则它作为余等化子是满态射，且由像的核表示有 $\ker p=\operatorname{im}i$。

左正合与右正合同时成立，恰好就是短正合。
