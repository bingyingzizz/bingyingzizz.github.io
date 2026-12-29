# 薄 QR 分解把最小二乘化为一次回代
`imp.qr-least-squares` · 推出 · strong 边 · 根 `../`

`thm.qr-decomposition` QR 分解 + `prop.inner-pythagoras` 内积空间的勾股定理 + `def.orthogonal-projection` 正交投影 + `prop.conjugate-transpose-laws` 共轭转置的运算律 → `thm.least-squares` 列满秩最小二乘

由薄 QR 分解写 $A=QR$，$Q^{\dagger}Q=I$，$R$ 为正对角元的上三角矩阵。从末行起逐行回代，每一步都除以非零的对角元，故 $R$ 可逆。令 $x_0$ 为方程 $Rx_0=Q^{\dagger}b$ 的唯一解。此时 $Q^{\dagger}(b-Ax_0)=0$，所以残差与 $Q$ 的列空间正交。因 $R$ 可逆，这也是 $A$ 的列空间，$Ax_0$ 即正交投影。

> 续见 proofs/imp.qr-least-squares.2.md
