# 互补指标给出带符号的置换矩阵
`imp.exterior-complementary-perfect-pairing` · 推出 · strong 边 · 根 `../`

`def.exterior-power-module` 交换环上模的外幂 + `prop.exterior-module-universal-and-operations` 模外幂的泛性质与运算 + `thm.exterior-power-finite-free-basis` 有限自由模外幂的基 + `def.module-hom` 模同态 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 → `prop.exterior-complementary-perfect-pairing` 互补次数外幂的完美配对

同一配对 $B$ 的第二伴随把 $e_J$ 送到映射 $e_I\mapsto B(e_I,e_J)$。它的矩阵是第一伴随矩阵的转置，每行每列各有一个单位系数 $\pm1$、其余为零，所以它也是同构。借助空楔积，这涵盖了 $d=0$ 与 $d=n$。

用 $e$ 把 $L$ 与 $R$ 等同即得 $B_e$。若 $e'=ce$ 是 $L$ 的另一组基，则 $c$ 是单位且 $B_{e'}=c^{-1}B_e$。所以取值于标量的配对依赖于所选生成元，而取值于 $L$ 的配对不依赖。 ∎
