# 由对易标架的局部流构造平坦坐标
`imp.mf2-frobenius-integral` · 推出 · strong 边 · 根 `../`

`def.involutive-distribution` 对合分布 + `prop.distribution-local-frame` 切分布的局部标架判据 + `prop.commuting-flows` 交换向量场与流 + `thm.flow-local` 局部流 + `lem.flat-distribution-leaves` 从平坦坐标拼出极大积分叶 + `lem.integral-manifold-involutive` 积分流形上的括号 + `thm.inverse-function` 逆映射定理 + `prop.det-invertible` 行列式非零与可逆性 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 → `thm.frobenius` Frobenius 定理

**局部流交换。** 记 $X_i$ 的局部流为 $\varphi^i_t$。由 `prop.commuting-flows`，存在 $p$ 的邻域 $U_0$ 和 $\varepsilon>0$，使任意两个流在 $U_0$ 的各点、时间小于 $\varepsilon$ 时可以交换次序。由 `thm.flow-local`，再缩小初值的邻域和时间范围，可使至多 $k$ 个流依次作用的所有中间点都留在 $U_0$ 中。

> 续见 proofs/imp.mf2-frobenius-integral.4.md
