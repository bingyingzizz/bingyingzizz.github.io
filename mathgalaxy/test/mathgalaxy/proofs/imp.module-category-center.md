# 由正则模上的值确定自然变换
`imp.module-category-center` · 推出 · strong 边 · 根 `../`

`def.module-category` 模范畴 + `def.module-hom` 模同态 + `def.ring-center` 环的中心 + `prop.ring-center-subring` 环的中心是交换子环 → `prop.module-category-center` 模范畴的中心

对 $z\in Z(R)$，各模上左乘 $z$ 是加性映射，且 $z(rm)=(zr)m=(rz)m=r(zm)$，故为左模同态。模同态保持每个标量的作用，故这些左乘映射构成自然变换。反之设 $\eta$ 是自然变换，令 $z=\eta_R(1)$。对模 $M$ 与 $m\in M$，同态 $R\to M$，$r\mapsto rm$ 的自然性给出 $\eta_M(m)=zm$。对 $M=R$，所得公式说明分量是左乘，而该分量本身左线性，代入环元与单位元的乘积便得 $zr=rz$，故 $z$ 居中。两个对应互逆。由环的中心是交换子环，它与 $R$ 共用单位元；逐模计算可知左乘的和对应中心元之和、复合对应中心元之积

> 续见 proofs/imp.module-category-center.2.md
