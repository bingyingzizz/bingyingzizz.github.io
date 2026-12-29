# 互补指标给出带符号的置换矩阵
`imp.exterior-complementary-perfect-pairing` · 推出 · strong 边 · 根 `../`

`def.exterior-power-module` 交换环上模的外幂 + `prop.exterior-module-universal-and-operations` 模外幂的泛性质与运算 + `thm.exterior-power-finite-free-basis` 有限自由模外幂的基 + `def.module-hom` 模同态 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 → `prop.exterior-complementary-perfect-pairing` 互补次数外幂的完美配对

双线性来自外幂上的乘法，基定理给出 $L=R e$，且系数唯一。

对递增的 $d$ 指标集 $I$，令 $I^{c}$ 为按递增顺序排列的余集。对递增的 $(n-d)$ 指标集 $J$，若 $J\ne I^{c}$，则楔积 $e_I\wedge e_J$ 为零（出现重复指标）。否则 $e_I\wedge e_J=\varepsilon_I e$，其中 $\varepsilon_I\in\{1,-1\}$ 是由拼接 $I$ 与 $I^{c}$ 所得置换的符号：用对换排序，每个对换改变楔积的符号。

> 续见 proofs/imp.exterior-complementary-perfect-pairing.2.md
