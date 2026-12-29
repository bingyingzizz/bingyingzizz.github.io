# 将代表元的改变量共轭回正规子群
`imp.quotient-group-construction` · 推出 · strong 边 · 根 `../`

`def.quotient-group` 商群 + `def.group-hom` 群同态 + `def.group-kernel` 群同态的核 + `def.normal-subgroup` 正规子群 + `def.group` 群 + `prop.coset-partition` 左右陪集的划分与对应 → `prop.quotient-group-construction` 商群乘法与自然投影

由陪集划分的相等判据，同一左陪集的代表元恰相差右乘一个 $N$ 中的元素。对 $n,m\in N$，有 $(gn)(hm)=gh(h^{-1}nh)m\in ghN$，故积的陪集不变。结合律由代表元的结合律给出，单位元为 $N$，$gN$ 的逆为 $g^{-1}N$。每个陪集都有代表元，且 $\pi(gh)=\pi(g)\pi(h)$。由 $gN=N\iff g\in N$ 得核的断言。反之，若某群运算 $\star$ 使 $\pi$ 保乘法，则 $gN\star hN=\pi(g)\star\pi(h)=\pi(gh)=ghN$。这已确定每一对陪集的积。
