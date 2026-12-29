# 限制陪域并比较所有单态分解
`imp.grp-kernel-image` · 推出 · strong 边 · 根 `../`

`prop.grp-zero` 平凡群是群范畴的零对象 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `def.group-kernel` 群同态的核 + `def.group-image` 群同态的像 + `def.mono` 单态射与满态射 + `def.kernel-cokernel` 核与余核 + `def.image` 像 / 余像 → `prop.grp-kernel-image` 群范畴中的核与像

核与像都是子群，两支含入都是单射，因而可以左消去。平凡群是零对象，所以零态射恰是取值恒为单位元的同态。若 $a:K\to G$ 满足 $fa=0$，则每个 $a(k)$ 都落在核子群中。把 $a$ 的陪域限制到这个子群就给出唯一的分解。

> 续见 proofs/imp.grp-kernel-image.2.md
