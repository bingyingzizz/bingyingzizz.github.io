# 有限阶复矩阵的特征值落在单位圆上（Schur 三角化）
`imp.complex-character-inversion` · 推出 · strong 边 · 根 `../`

`thm.schur-triangularization` Schur 三角化 + `prop.trace-basic` 迹的线性、循环性与相似不变性 + `thm.lagrange` Lagrange 定理 + `prop.cyclic-model` 循环子群与元素的阶 + `def.group-character` 群特征标 + `def.character-inner-product` 特征标配对 + `def.complex` 复数 ℂ + `def.group-function-hermitian-inner-product` 群函数的 Hermite 内积 → `prop.complex-character-inversion` 复特征标的取逆与共轭

，两边与各自的复共轭相乘，得 $(\lambda_j\overline{\lambda_j})^m=1$，从而 $|\lambda_j|=1$ 且 $\lambda_j^{-1}=\overline{\lambda_j}$。

> 续见 proofs/imp.complex-character-inversion.3.md
