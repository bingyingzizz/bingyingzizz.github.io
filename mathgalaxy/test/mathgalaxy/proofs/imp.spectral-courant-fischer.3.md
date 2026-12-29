# 谱定理 $\Longrightarrow$ Courant–Fischer（Rayleigh 商 + 维数计数）
`imp.spectral-courant-fischer` · 推出 · strong 边 · 根 `../`

`cor.hermitian-spectral` Hermite 矩阵谱定理 + `thm.spectral-matrix-real` 实对称矩阵谱定理 + `thm.rank-nullity` 秩-零化度定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.evt` 最值定理 → `thm.courant-fischer` Courant–Fischer 极小极大原理

**③ 下界与取等**。取 $S_{0} = \operatorname{span}(u_{1}, \ldots, u_{k})$：其上 $c_{k+1} = \cdots = c_{n} = 0$，故 $R_{A} \ge \lambda_{k}$，且 $x = u_{k}$ 取到等号。两边合起来得 $\max_{\dim S = k} \min_{S} R_{A} = \lambda_{k}$。

**④ 第二式。** 任意 $n-k+1$ 维子空间 $T$ 与 $S_0$ 同理有非零交向量，其 Rayleigh 商至少为 $\lambda_k$，故 $T$ 上最大值至少为 $\lambda_k$。对 $T_0=\operatorname{span}(u_k,\ldots,u_n)$，加权平均至多为 $\lambda_k$，在 $u_k$ 取等，因此第二式成立。
