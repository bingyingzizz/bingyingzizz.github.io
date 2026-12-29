# 有限阶复矩阵的特征值落在单位圆上（Schur 三角化）
`imp.complex-character-inversion` · 推出 · strong 边 · 根 `../`

`thm.schur-triangularization` Schur 三角化 + `prop.trace-basic` 迹的线性、循环性与相似不变性 + `thm.lagrange` Lagrange 定理 + `prop.cyclic-model` 循环子群与元素的阶 + `def.group-character` 群特征标 + `def.character-inner-product` 特征标配对 + `def.complex` 复数 ℂ + `def.group-function-hermitian-inner-product` 群函数的 Hermite 内积 → `prop.complex-character-inversion` 复特征标的取逆与共轭

$\rho(g^{-1})$ 与 $T^{m-1}$ 相似。由迹的相似不变性，
$$\chi(g^{-1})=\sum_j\lambda_j^{m-1}=\sum_j\overline{\lambda_j}=\overline{\chi(g)}.$$
将这个恒等式代入 `def.character-inner-product` 与 `def.group-function-hermitian-inner-product` 的定义，便得到所述两种配对相等的等式。

> 有限群的有限维复表示的特征标满足
$$\chi(g^{-1})=\overline{\chi(g)}.$$
因此对任意复值函数 $f$ 有 $\langle f,\chi\rangle=(f,\chi)_{\mathbb C}$。
