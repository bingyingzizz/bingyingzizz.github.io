# 行列式乘性给必要性，伴随恒等式给充分性
`imp.det-unit-invertible` · 推出 · strong 边 · 根 `../`

`thm.det-multiplicative` 行列式的乘性 + `prop.adjugate-identity` 古典伴随矩阵恒等式 + `def.determinant` 行列式 + `def.invertible-matrix` 可逆矩阵 + `def.ring-unit` 环的可逆元 → `prop.det-unit-invertible` 行列式为单位与矩阵可逆

积中换序。

> 设 $K$ 是交换含幺环，$n\ge0$，$A\in M_n(K)$。则 $A$ 存在双侧逆矩阵（$AA^{-1}=A^{-1}A=I_n$），当且仅当 $\det A$ 是 $K$ 的可逆元，即
$$\det A\in K^\times.$$
当 $n=0$ 时，唯一空矩阵 $I_0$ 是自身的逆，且 $\det I_0=1$。
