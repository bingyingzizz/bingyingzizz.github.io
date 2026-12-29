# 由对易标架的局部流构造平坦坐标
`imp.mf2-frobenius-integral` · 推出 · strong 边 · 根 `../`

`def.involutive-distribution` 对合分布 + `prop.distribution-local-frame` 切分布的局部标架判据 + `prop.commuting-flows` 交换向量场与流 + `thm.flow-local` 局部流 + `lem.flat-distribution-leaves` 从平坦坐标拼出极大积分叶 + `lem.integral-manifold-involutive` 积分流形上的括号 + `thm.inverse-function` 逆映射定理 + `prop.det-invertible` 行列式非零与可逆性 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 → `thm.frobenius` Frobenius 定理

标架得到 $\mathcal D$ 的标架 $X_1,\ldots,X_k$，满足 $X_i(x^j)=\delta_i^j$（$j\le k$）。于是
$$[X_i,X_j](x^l)=X_i(\delta_j^l)-X_j(\delta_i^l)=0\qquad(l\le k).$$
由对合性，$[X_i,X_j]$ 属于 $\mathcal D$，而前 $k$ 个坐标微分在 $\mathcal D$ 的每个纤维上构成对偶空间的基，所以 $[X_i,X_j]=0$。

> 续见 proofs/imp.mf2-frobenius-integral.3.md
