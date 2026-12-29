# 限制陪域并比较所有单态分解
`imp.grp-kernel-image` · 推出 · strong 边 · 根 `../`

`prop.grp-zero` 平凡群是群范畴的零对象 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `def.group-kernel` 群同态的核 + `def.group-image` 群同态的像 + `def.mono` 单态射与满态射 + `def.kernel-cokernel` 核与余核 + `def.image` 像 / 余像 → `prop.grp-kernel-image` 群范畴中的核与像

再设 $f=mh$，其中 $m:L\to H$ 是单态射。若 $m(x)=m(y)$，则从整数加法群到 $L$ 的两个同态 $n\mapsto x^n$ 与 $n\mapsto y^n$ 经 $m$ 复合后相同。消去 $m$ 并取 $n=1$ 得 $x=y$。因此 $u:f(G)\to L$ 可由 $u(f(g))=h(g)$ 良定义。由 $h$ 保持乘法可知 $u$ 是同态，$mu$ 是含入，而 $u$ 与缩小陪域后的同态复合就是 $h$。由于每个像元素都写成 $f(g)$，这样的 $u$ 唯一。
