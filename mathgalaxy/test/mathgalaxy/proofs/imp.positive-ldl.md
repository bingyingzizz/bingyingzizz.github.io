# 把 Cholesky 因子的对角元单独提出
`imp.positive-ldl` · 推出 · strong 边 · 根 `../`

`prop.cholesky-positive` Cholesky 分解 + `thm.lu-decomposition` LU 分解 + `thm.sylvester-criterion` Sylvester 判据 + `def.triangular-matrix` 三角矩阵 → `prop.positive-ldl` 正定矩阵的单位下三角分解

由 Cholesky 分解写 $A=CC^{\dagger}$。取 $E$ 为由 $C$ 的对角元组成的正对角阵。令 $L=CE^{-1}$、$D=E^2$，即有 $A=LDL^{\dagger}$。由 Sylvester 判据，顺序主子式全正，故不换行的 LU 分解唯一。由于 $DL^{\dagger}$ 上三角，每个这样的分解都给出同一对 LU 因子，而上三角因子的对角元就是 $D$ 的对角元，故 $D$ 也唯一。
