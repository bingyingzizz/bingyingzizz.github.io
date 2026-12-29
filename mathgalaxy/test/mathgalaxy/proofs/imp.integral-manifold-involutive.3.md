# 把两个场提升到积分流形，再用相关向量场的括号
`imp.integral-manifold-involutive` · 推出 · strong 边 · 根 `../`

`def.integral-manifold` 积分流形 + `def.involutive-distribution` 对合分布 + `prop.related-vector-fields` 相关向量场的括号 + `prop.det-invertible` 行列式非零与可逆性 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 → `lem.integral-manifold-involutive` 积分流形上的括号

**括号。** 按构造，$\tilde X$ 与 $X$、$\tilde Y$ 与 $Y$ 沿 $i:N'\to U$ 相关。由 `prop.related-vector-fields`，
$$[X,Y]_{i(q)}=\mathrm di_q\bigl([\tilde X,\tilde Y]_q\bigr)\in\mathrm di_q(T_qN)=\mathcal D_{i(q)}.$$

若每点都落在某个积分流形上，则对任意开集 $U$ 和 $U$ 上取值于 $\mathcal D$ 的光滑向量场 $X,Y$，$[X,Y]$ 在 $U$ 的每点都取值于 $\mathcal D$，这就是对合性。∎
