# 行列式乘性给必要性，伴随恒等式给充分性
`imp.det-unit-invertible` · 推出 · strong 边 · 根 `../`

`thm.det-multiplicative` 行列式的乘性 + `prop.adjugate-identity` 古典伴随矩阵恒等式 + `def.determinant` 行列式 + `def.invertible-matrix` 可逆矩阵 + `def.ring-unit` 环的可逆元 → `prop.det-unit-invertible` 行列式为单位与矩阵可逆

若 $n=0$，$I_0$ 是唯一的空矩阵，乘法仍得自身；按 `def.determinant` 的空积约定 $\det I_0=1$，两条件都成立。

> 续见 proofs/imp.det-unit-invertible.2.md
