# 列满秩最小二乘　`thm.least-squares`　·　说明
根 `../`

法方程要求残差与每一列正交。薄 QR 分解 $A=QR$ 给出上三角方程 $Rx_0=Q^{\dagger}b$，可直接回代，无须先形成 $A^{\dagger}A$。法方程的条件数与舍入例子见 `prop.normal-equation-condition`。任意秩情形的法方程、唯一拟合向量及全部解见 `prop.least-squares-general`。要选出其中范数最小者，见 `prop.pseudoinverse-minimal-solution`。
