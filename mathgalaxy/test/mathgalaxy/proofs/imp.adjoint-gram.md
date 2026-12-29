# 将伴随恒等式写成坐标等式
`imp.adjoint-gram` · 推出 · strong 边 · 根 `../`

`prop.finite-adjoint` 有限维伴随的存在唯一性 + `prop.gram-coordinates` 内积的坐标与 Gram 矩阵换基 + `prop.gram-positive` Gram 矩阵的正定性与线性无关 + `prop.matrix-invertibility` 方阵可逆的秩与核判据 → `prop.adjoint-gram` 一般基下的伴随矩阵公式

由有限维伴随的存在唯一性，记其矩阵为 $B$。由内积的坐标公式，伴随恒等式及其共轭给出
$$y^{\dagger}HAx=(By)^{\dagger}Gx,\qquad x^{\dagger}A^{\dagger}Hy=x^{\dagger}GBy.$$
令 $x,y$ 逐个取坐标向量，得 $A^{\dagger}H=GB$。基向量线性无关，故 Gram 矩阵正定；若 $Gc=0$，则 $c^{\dagger}Gc=0$ 推出 $c=0$，故由方阵可逆的秩与核判据可逆。解得 $B=G^{-1}A^{\dagger}H$。同一组基下，保内积等价于 $y^{\dagger}A^{\dagger}GAx=y^{\dagger}Gx$ 对一切 $x,y$ 成立，逐项比较即得结论。
