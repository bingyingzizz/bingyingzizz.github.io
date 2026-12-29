# 由单态射与满态射的正规性
`imp.image-kernel-cokernel` · 推出 · strong 边 · 根 `../`

`def.image` 像 / 余像 + `def.kernel-cokernel` 核与余核 + `prop.abelian-category-criteria` 阿贝尔范畴的判据 → `prop.image-kernel-cokernel` 像就是余核的核

由 `prop.abelian-category-criteria`，令 $m=\ker(\operatorname{coker} f)$、$q=\operatorname{coker}(\ker f)$，则 $f=mcq$，其中 $c$ 为同构，因而 $e=cq$ 满。

若另有 $f=m'e'$，其中 $m'$ 单，令 $p'=\operatorname{coker}m'$。由 $p'f=0$ 得 $p'me=0$，消去 $e$ 得 $p'm=0$。而 $m'$ 是自身余核的核，按 `def.kernel-cokernel`，存在唯一 $u$ 使 $m'u=m$。从 $m'ue=m'e'$ 消去 $m'$ 得 $ue=e'$。这正是 `def.image` 要求的最小性。

在反范畴中应用同一论证，得到 $q$ 给出余像。此时 $c$ 恰为从余像到像的典范同构。
