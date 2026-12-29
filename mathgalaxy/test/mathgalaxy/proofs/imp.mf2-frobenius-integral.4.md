# 由对易标架的局部流构造平坦坐标
`imp.mf2-frobenius-integral` · 推出 · strong 边 · 根 `../`

`def.involutive-distribution` 对合分布 + `prop.distribution-local-frame` 切分布的局部标架判据 + `prop.commuting-flows` 交换向量场与流 + `thm.flow-local` 局部流 + `lem.flat-distribution-leaves` 从平坦坐标拼出极大积分叶 + `lem.integral-manifold-involutive` 积分流形上的括号 + `thm.inverse-function` 逆映射定理 + `prop.det-invertible` 行列式非零与可逆性 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 → `thm.frobenius` Frobenius 定理

**平坦坐标。** 平移坐标使 $p$ 为原点，$S$ 为横截面 $x^1=\cdots=x^k=0$。令
$$\Psi(t_1,\ldots,t_k,s)=\varphi^1_{t_1}\varphi^2_{t_2}\cdots\varphi^k_{t_k}(s),\qquad s\in S.$$
由交换性，可以把 $\varphi^i_{t_i}$ 移到最左边，再对 $t_i$ 求导，得 $\partial_{t_i}\Psi=X_i\circ\Psi$。在原点，$\mathrm d\Psi$ 把前 $k$ 个方向送到 $X_1(p),\ldots,X_k(p)$，在 $S$ 的切方向上为恒等。前者在 $x^1,\ldots,x^k$ 方

> 续见 proofs/imp.mf2-frobenius-integral.5.md
