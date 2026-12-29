# 把两个场提升到积分流形，再用相关向量场的括号
`imp.integral-manifold-involutive` · 推出 · strong 边 · 根 `../`

`def.integral-manifold` 积分流形 + `def.involutive-distribution` 对合分布 + `prop.related-vector-fields` 相关向量场的括号 + `prop.det-invertible` 行列式非零与可逆性 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 → `lem.integral-manifold-involutive` 积分流形上的括号

**光滑性。** 设 $k=\dim N$，$q_0\in N'$。在 $q_0$ 与 $i(q_0)$ 附近取坐标，记 $J(q)$ 为 $i$ 的 Jacobi 矩阵，它有 $k$ 列且列满秩。选取 $k$ 行，使所得子方阵 $B(q)$ 在 $q_0$ 处可逆。$\det B$ 连续，故在 $q_0$ 附近非零，由 `prop.det-invertible`，$B$ 在那里可逆；由 `lem.matrix-inverse-regularity`，$B^{-1}$ 光滑。取方程 $\mathrm di_q(\tilde X_q)=X_{i(q)}$ 的这 $k$ 个分量，$\tilde X$ 的分量列等于 $B(q)^{-1}$ 乘以 $X\circ i$ 的相应分量列，因而光滑。$\tilde Y$ 同理。$k=0$ 时两个场都为零，无须计算。

> 续见 proofs/imp.integral-manifold-involutive.3.md
