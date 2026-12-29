# 归一化向量并逐点估计算子和
`imp.operator-norm` · 推出 · strong 边 · 根 `../`

`def.bounded-operator` 有界线性算子 + `prop.linear-hom-operations` 线性映射的运算 + `def.norm` 范数 + `def.bound` 界与确界 + `thm.real-ordered-field` ℝ 是完备有序域 + `def.sup-inf` 确界 → `prop.operator-norm` 算子范数与最小有界常数

闭单位球含零，且任一非负有界常数都是该球上 $\|ux\|$ 的上界，故上确界存在且不超过任一这样的常数。对 $x\ne0$，将 $x/\|x\|$ 代入单位球可得 $\|ux\|\le\|u\|\|x\|$，而 $x=0$ 时显然成立。于是算子范数本身可作常数，并且取值为零时算子必为零。
若 $E\ne\{0\}$，相同的归一化说明单位球面的上确界与所有非零向量的比值上确界相同，此数可作有界常数，又不超过闭单位球上的上确界，故三者相等。若 $E=\{0\}$，则仅有零算子，其范数为零。
线性映射逐点相加和数乘后仍线性。对 $u,v\in B(E,F)$，$\|(u+v)x\|\le(\|u\|+\|v\|)\|x\|$，故和有界且满足三角不等式。由

> 续见 proofs/imp.operator-norm.2.md
