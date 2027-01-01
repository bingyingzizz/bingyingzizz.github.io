# 在每个陪集上取共同的像
`imp.quotient-group-universal` · 推出 · strong 边 · 根 `../`

`prop.quotient-group-construction` 商群乘法与自然投影 + `def.group-hom` 群同态 + `def.group-kernel` 群同态的核 + `def.quotient-group` 商群 + `prop.group-hom-laws` 群同态保单位元、逆元和整数幂 + `def.equalizer` 等化子 / 余等化子 + `prop.coset-partition` 左右陪集的划分与对应 → `prop.quotient-group-universal` 商群的泛性质

若分解存在，则 $n\in N$ 时 $f(n)=\bar f(N)=e_H$，因为群同态保单位元。反之，由陪集相等判据，若 $N\subseteq\ker f$，则 $f(gn)=f(g)f(n)=f(g)$，故 $\bar f(gN)=f(g)$ 良定义。由 $\bar f(ghN)=f(g)f(h)$ 知它保持乘法，因而是同态。商群的单位元 $N$ 被送到 $e_H$。此式定义的映射给出所求分解，且因 $\pi$ 满射而唯一。含入与恒取单位元的同态都是群同态。$\pi$ 与二者复合都取值于商群单位元。$f$ 与二者的复合相等恰好说 $N\subseteq\ker f$，所证的唯一分解正是余等化子的泛性质。
