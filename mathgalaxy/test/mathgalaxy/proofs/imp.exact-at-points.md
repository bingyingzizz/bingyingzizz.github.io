# 从两端的消去律和中间的像核相等推出正合性
`imp.exact-at-points` · 推出 · strong 边 · 根 `../`

`def.exact-sequence` 一般正合列 + `def.abelian-category` 阿贝尔范畴 + `def.kernel-cokernel` 核与余核 + `prop.equalizer-mono` 等化子是单态射，余等化子是满态射 + `prop.image-kernel-cokernel` 像就是余核的核 → `prop.exact-at-points` 短正合列的逐项判据

**两端。** 从零对象出发的箭头的像是由零对象给出的子对象，指向零对象的箭头的核是整个源对象。因此左端正合等价于 $\ker i=0$，右端正合等价于 $\operatorname{im}p=M''$。

若 $i$ 是单态射，则 $iu=0$ 蕴含 $u=0$，所以它的核为零。反过来，若核为零，由 $iu=iv$ 得 $i(u-v)=0$，故 $u-v$ 经零对象分解，即 $u=v$。

> 续见 proofs/imp.exact-at-points.2.md
