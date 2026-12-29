# 谱定理 $\Longrightarrow$ Courant–Fischer（Rayleigh 商 + 维数计数）
`imp.spectral-courant-fischer` · 推出 · strong 边 · 根 `../`

`cor.hermitian-spectral` Hermite 矩阵谱定理 + `thm.spectral-matrix-real` 实对称矩阵谱定理 + `thm.rank-nullity` 秩-零化度定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.evt` 最值定理 → `thm.courant-fischer` Courant–Fischer 极小极大原理

**② 上界**。任取 $\dim S = k$：$S$ 与 $\operatorname{span}(u_{k}, \ldots, u_{n})$ 的维数之和 $k + (n - k + 1) > n$，故有非零交向量：从两空间的外直和到原空间的差映射由秩零化度定理有非零核，交中非零向量满足 $c_{1} = \cdots = c_{k-1} = 0$，于是 $R_{A} \le \lambda_{k}$；所以 $\min_{S} R_{A} \le \lambda_{k}$ 对一切 $\dim S = k$ 的 $S$ 成立。

> 续见 proofs/imp.spectral-courant-fischer.3.md
