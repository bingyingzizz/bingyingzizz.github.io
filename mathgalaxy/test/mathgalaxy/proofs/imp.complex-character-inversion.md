# 有限阶复矩阵的特征值落在单位圆上（Schur 三角化）
`imp.complex-character-inversion` · 推出 · strong 边 · 根 `../`

`thm.schur-triangularization` Schur 三角化 + `prop.trace-basic` 迹的线性、循环性与相似不变性 + `thm.lagrange` Lagrange 定理 + `prop.cyclic-model` 循环子群与元素的阶 + `def.group-character` 群特征标 + `def.character-inner-product` 特征标配对 + `def.complex` 复数 ℂ + `def.group-function-hermitian-inner-product` 群函数的 Hermite 内积 → `prop.complex-character-inversion` 复特征标的取逆与共轭

零维时两边都是零。设表示非零。由 Lagrange 定理，循环子群 $\langle g\rangle$ 的阶 $m$ 整除 $|G|$。由 `prop.cyclic-model`，$g^m=1$，故 $A=\rho(g)$ 满足 $A^m=I$。用 Schur 三角化把 $A$ 写成相似于上三角矩阵 $T$ 的形式。$T^m=I$，所以每个对角元 $\lambda_j$ 满足 $\lambda_j^m=1$

> 续见 proofs/imp.complex-character-inversion.2.md
