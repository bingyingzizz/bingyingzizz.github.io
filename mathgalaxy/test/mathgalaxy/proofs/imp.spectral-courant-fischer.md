# 谱定理 $\Longrightarrow$ Courant–Fischer（Rayleigh 商 + 维数计数）
`imp.spectral-courant-fischer` · 推出 · strong 边 · 根 `../`

`cor.hermitian-spectral` Hermite 矩阵谱定理 + `thm.spectral-matrix-real` 实对称矩阵谱定理 + `thm.rank-nullity` 秩-零化度定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.evt` 最值定理 → `thm.courant-fischer` Courant–Fischer 极小极大原理

**① Rayleigh 商是加权平均**。由 Hermite 矩阵谱定理或实对称矩阵谱定理取标准正交特征基 $u_{1}, \ldots, u_{n}$，$Au_{i} = \lambda_{i}u_{i}$，$\lambda_{1} \ge \cdots \ge \lambda_{n}$；对 $x = \sum c_{i}u_{i} \ne 0$ 有 $R_{A}(x) = \sum \lambda_{i}|c_{i}|^{2} \big/\ \sum |c_{i}|^{2}$，即以 $|c_{i}|^{2}$ 为权的加权平均。因商对非零倍数不变，在每个非零子空间只须考虑单位球面。取正交坐标将该球面视为实欧氏空间中的非空有界闭集，由 Heine–Borel 定理它紧，连续的 Rayleigh 商由最值定理取得最大和最小值。

> 续见 proofs/imp.spectral-courant-fischer.2.md
