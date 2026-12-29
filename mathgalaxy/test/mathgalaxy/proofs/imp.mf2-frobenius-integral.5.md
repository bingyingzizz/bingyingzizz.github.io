# 由对易标架的局部流构造平坦坐标
`imp.mf2-frobenius-integral` · 推出 · strong 边 · 根 `../`

`def.involutive-distribution` 对合分布 + `prop.distribution-local-frame` 切分布的局部标架判据 + `prop.commuting-flows` 交换向量场与流 + `thm.flow-local` 局部流 + `lem.flat-distribution-leaves` 从平坦坐标拼出极大积分叶 + `lem.integral-manifold-involutive` 积分流形上的括号 + `thm.inverse-function` 逆映射定理 + `prop.det-invertible` 行列式非零与可逆性 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 → `thm.frobenius` Frobenius 定理

向的分量组成单位矩阵，后者的这些分量为零，故全部像向量构成一组基。由 `thm.inverse-function`，$\Psi$ 有光滑的局部逆，它给出 $p$ 附近的坐标 $(t,s)$，其中 $\partial_{t_i}=X_i$。因此 $\mathcal D$ 由前 $k$ 个坐标向量场生成。$k=0$ 时标架为空，任意坐标都平坦。

> 续见 proofs/imp.mf2-frobenius-integral.6.md
