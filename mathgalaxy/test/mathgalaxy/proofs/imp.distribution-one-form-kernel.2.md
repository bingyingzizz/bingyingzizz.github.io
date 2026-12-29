# 解出一个坐标分量并用对偶标架构造定义形式
`imp.distribution-one-form-kernel` · 推出 · strong 边 · 根 `../`

`prop.distribution-local-frame` 切分布的局部标架判据 + `thm.rank-nullity` 秩-零化度定理 + `def.form-on-manifold` 微分形式 + `prop.det-invertible` 行列式非零与可逆性 + `prop.adjugate-identity` 古典伴随矩阵恒等式 → `prop.distribution-one-form-kernel` 余维一分布与一形式的核

反过来，把秩 $n-1$ 光滑切分布的局部标架 $X_1,\ldots,X_{n-1}$ 按 `prop.distribution-local-frame` 证明中的方法，选取一个坐标向量场补成切丛的标架 $X_1,\ldots,X_n$，令 $A$ 为这些向量场的坐标列矩阵。由 `prop.det-invertible` 和 `prop.adjugate-identity`，逆矩阵光滑。以 $A^{-1}$ 的第 $n$ 行为系数作一形式 $\omega$。它光滑，并满足 $\omega(X_n)=1$ 和 $\omega(X_j)=0$（$j<n$）。因此 $\omega$ 处处非零，核恰为由 $X_1,\ldots,X_{n-1}$ 张成的分布。∎
