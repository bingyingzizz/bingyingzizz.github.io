# 在子空间中沿相反方向变分，刻画正交余项
`imp.fa-projconvex-subspace` · 推出 · strong 边 · 根 `../`

`thm.projection-convex` 凸闭集的最近点 + `prop.operator-norm` 算子范数与最小有界常数 → `thm.projection-subspace` 闭子空间的正交投影

残差 $x-P_E x$ 属于 $E^\perp$。因此 $\alpha x_1+\beta x_2$ 减去 $\alpha P_E x_1+\beta P_E x_2\in E$ 后仍在 $E^\perp$ 中，由刚证的刻画，$P_E$ 线性。分解 $x=P_E x+(x-P_E x)$ 唯一，因为 $E\cap E^\perp=\{0\}$。

两项正交，故 $\|x\|^2=\|P_E x\|^2+\|x-P_E x\|^2$，由算子范数的定义得 $\|P_E\|\le1$。若 $E\ne\{0\}$，取单位向量 $v\in E$，则 $P_Ev=v$，故 $\|P_E\|=1$。

> 从变分不等式得到正交性，由此建立的正交分解用于证明 Riesz 表示定理。
