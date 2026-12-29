# 由对易标架的局部流构造平坦坐标
`imp.mf2-frobenius-integral` · 推出 · strong 边 · 根 `../`

`def.involutive-distribution` 对合分布 + `prop.distribution-local-frame` 切分布的局部标架判据 + `prop.commuting-flows` 交换向量场与流 + `thm.flow-local` 局部流 + `lem.flat-distribution-leaves` 从平坦坐标拼出极大积分叶 + `lem.integral-manifold-involutive` 积分流形上的括号 + `thm.inverse-function` 逆映射定理 + `prop.det-invertible` 行列式非零与可逆性 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 → `thm.frobenius` Frobenius 定理

**构造对易标架。** 在所选点 $p$ 重排局部坐标，使前 $k$ 个坐标微分在 $\mathcal D_p$ 上的限制构成对偶空间的基，再缩小邻域使这一性质处处成立。由 `prop.distribution-local-frame` 取局部标架 $Z_1,\ldots,Z_k$，则方阵 $\bigl(Z_i(x^j)\bigr)_{i,j\le k}$ 的行列式处处非零。由 `prop.det-invertible`，该矩阵可逆；由 `lem.matrix-inverse-regularity`，它的逆矩阵光滑。用逆矩阵变换

> 续见 proofs/imp.mf2-frobenius-integral.2.md
