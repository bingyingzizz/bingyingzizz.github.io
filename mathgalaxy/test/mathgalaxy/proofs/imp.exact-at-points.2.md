# 从两端的消去律和中间的像核相等推出正合性
`imp.exact-at-points` · 推出 · strong 边 · 根 `../`

`def.exact-sequence` 一般正合列 + `def.abelian-category` 阿贝尔范畴 + `def.kernel-cokernel` 核与余核 + `prop.equalizer-mono` 等化子是单态射，余等化子是满态射 + `prop.image-kernel-cokernel` 像就是余核的核 → `prop.exact-at-points` 短正合列的逐项判据

若 $p$ 是满态射，由阿贝尔范畴的定义，它是自身核的余核，且它的余核为零。由像的核表示，$\operatorname{im}p=M''$。反过来，若像为整个目标对象，任何满足 $up=0$ 的箭头 $u$ 都为零，因为 $p$ 经 $\ker u$ 分解，因而 $\ker u$ 包含整个像。对两箭头之差应用这一点，便得 $p$ 是满态射。

**中间。** 在 $M$ 处正合是指 $\operatorname{im}i=\ker p$，此时自动有 $pi=0$。核是等化子，因而是单态射。反过来，单态射本身就代表它的像。因此左端和中间同时正合，当且仅当 $i$ 是 $p$ 的核。

> 续见 proofs/imp.exact-at-points.3.md
