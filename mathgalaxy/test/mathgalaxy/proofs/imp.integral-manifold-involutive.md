# 把两个场提升到积分流形，再用相关向量场的括号
`imp.integral-manifold-involutive` · 推出 · strong 边 · 根 `../`

`def.integral-manifold` 积分流形 + `def.involutive-distribution` 对合分布 + `prop.related-vector-fields` 相关向量场的括号 + `prop.det-invertible` 行列式非零与可逆性 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 → `lem.integral-manifold-involutive` 积分流形上的括号

在 $N$ 的开子集 $N'=i^{-1}(U)$ 上，$\mathrm di_q:T_qN\to\mathcal D_{i(q)}$ 是线性同构，所以有唯一的切向量 $\tilde X_q\in T_qN$ 满足 $\mathrm di_q(\tilde X_q)=X_{i(q)}$。同样定义 $\tilde Y_q$。

> 续见 proofs/imp.integral-manifold-involutive.2.md
