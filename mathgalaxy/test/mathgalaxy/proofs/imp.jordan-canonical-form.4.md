# 根子空间分解 + 幂零块 $\implies$ Jordan 标准形
`imp.jordan-canonical-form` · 推出 · strong 边 · 根 `../`

`thm.primary-decomposition` 根子空间分解 + `thm.vsbasis` 基扩充定理 + `def.quotient-vs` 商空间 → `thm.jordan-canonical-form` Jordan 标准形

拼合各 $V_i$ 的基即得 Jordan 形。若 $T$ 可对角化，则在特征基中 $(T-\lambda_iI)^{m_i}$ 正好在特征值为 $\lambda_i$ 的坐标上为零，因此 $V_i=\ker(T-\lambda_iI)$，各 $N_i=0$。这等价于所有链长均为一，此时所得矩阵本身就是对角阵。
