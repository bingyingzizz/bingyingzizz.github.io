# 行列式乘性给必要性，伴随恒等式给充分性
`imp.det-unit-invertible` · 推出 · strong 边 · 根 `../`

`thm.det-multiplicative` 行列式的乘性 + `prop.adjugate-identity` 古典伴随矩阵恒等式 + `def.determinant` 行列式 + `def.invertible-matrix` 可逆矩阵 + `def.ring-unit` 环的可逆元 → `prop.det-unit-invertible` 行列式为单位与矩阵可逆

以下取 $n\ge1$。若 $A$ 有双侧逆 $B$，由 `thm.det-multiplicative` 的交换环行列式乘性，
$$1=\det I_n=\det(AB)=\det A\,\det B,$$
所以 $\det A$ 是可逆元。反之若 $\det A$ 是可逆元，由 `prop.adjugate-identity`，
$$A\operatorname{adj}(A)=\operatorname{adj}(A)A=(\det A)I_n.$$
因此 $B=(\det A)^{-1}\operatorname{adj}(A)$ 满足 $AB=BA=I_n$，即 $A$ 可逆。交换性保证环中标量可以在这些矩阵乘

> 续见 proofs/imp.det-unit-invertible.3.md
