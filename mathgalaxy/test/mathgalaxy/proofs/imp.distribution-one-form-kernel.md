# 解出一个坐标分量并用对偶标架构造定义形式
`imp.distribution-one-form-kernel` · 推出 · strong 边 · 根 `../`

`prop.distribution-local-frame` 切分布的局部标架判据 + `thm.rank-nullity` 秩-零化度定理 + `def.form-on-manifold` 微分形式 + `prop.det-invertible` 行列式非零与可逆性 + `prop.adjugate-identity` 古典伴随矩阵恒等式 → `prop.distribution-one-form-kernel` 余维一分布与一形式的核

在 $p$ 附近写 $\omega=\sum_ia_i\,\mathrm dx^i$，重排坐标使 $a_n(p)\ne0$，缩小邻域使 $a_n$ 处处非零。向量场
$$X_j=\partial_j-\frac{a_j}{a_n}\,\partial_n\qquad(1\le j\le n-1)$$
光滑、逐点线性无关，且 $\omega(X_j)=0$。$\omega_q\ne0$，由 `thm.rank-nullity`，$\ker\omega_q$ 的维数是 $n-1$，这些场就是它的局部标架。由 `prop.distribution-local-frame`，$\ker\omega$ 是光滑切分布。

当 $n=1$ 时，空标架张成零分布。

> 续见 proofs/imp.distribution-one-form-kernel.2.md
