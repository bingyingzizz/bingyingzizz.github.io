# 由指数映射在原点的微分
`imp.normal-coord` · 推出 · strong 边 · 根 `../`

`def.exponential-map` 指数映射 + `prop.geodesic-existence` 测地线的局部存在唯一性 + `thm.inverse-function` 逆映射定理 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 → `lem.normal-coord-euclidean` 法坐标的欧氏性

**$g_{ij}(p) = \delta_{ij}$** 就是 $(\mathrm{d}\exp_{p})_{0} = \mathrm{id}$ 在坐标下的写法：基向量 $e_{i}$ 被送到 $\partial_{i}|_{p}$。
**$\Gamma^{k}_{ij}(p) = 0$。** $T_{p}S$ 中过原点的直线 $t\mapsto tv$ 在 $\exp_{p}$ 下是测地线，其中 $v$ 是任意切向量。

它在法坐标下的分量就是 $x^{k}(t) = tv^{k}$，于是 $\dot x^{i} = v^{i}$、$\ddot x^{k} = 0$。

> 续见 proofs/imp.normal-coord.4.md
