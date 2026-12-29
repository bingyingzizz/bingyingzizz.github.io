# 在每个特征子空间上取非负平方根
`imp.positive-square-root` · 推出 · strong 边 · 根 `../`

`prop.positive-spectrum` 正定与半正定的谱判据 + `cor.hermitian-spectral` Hermite 矩阵谱定理 + `thm.spectral-matrix-real` 实对称矩阵谱定理 → `prop.positive-square-root` 半正定平方根的存在与唯一性

依数域用实对称矩阵谱定理或 Hermite 矩阵谱定理，把空间正交分解为 $H$ 的特征子空间。由半正定的谱判据，每个特征值 $\lambda\ge0$。在 $E_\lambda$ 上规定 $P=\sqrt\lambda\,I$。它在标准正交特征基下是非负实对角阵，故半正定，且逐个子空间有 $P^2=H$。若 $H$ 正定，则所有 $\sqrt\lambda>0$。

若另一半正定矩阵 $Q$ 满足 $Q^2=H$，在 $Q$ 的标准正交特征基中，$Q$ 的对角元 $\mu_i$ 非负，$H$ 的对角元为 $\mu_i^2$。于是 $E_\lambda$ 由满足 $\mu_i^2=\lambda$ 的基向量张成，它们都满足 $\mu_i=\sqrt\lambda$。故即使 $\lambda$ 是重根或零，$Q$ 在整个 $E_\lambda$ 上也和 $P$ 相同。
