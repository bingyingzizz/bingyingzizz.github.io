# 非退化临界点　`def.nondegenerate-critical-point`　·　说明
根 `../`

忘掉 Hessian 非奇异这一附加条件，仍得到 `def.critical-point` 中实值函数的临界点。在这里所考虑的 $C^2$ 实值函数的范围内，反向包含不成立：例如一维函数 $f(x)=x^3$ 在原点满足 $f'(0)=f''(0)=0$，所以原点是临界点，却不是非退化临界点。

Hessian 非奇异条件在临界点处的 $C^2$ 局部坐标变换下不变，由 `prop.hessian-coordinate-change` 的 Hessian 合同公式得到。非退化临界点的局部标准形见 `thm.morse-lemma`。
