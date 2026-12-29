# 由指数映射在原点的微分
`imp.normal-coord` · 推出 · strong 边 · 根 `../`

`def.exponential-map` 指数映射 + `prop.geodesic-existence` 测地线的局部存在唯一性 + `thm.inverse-function` 逆映射定理 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 → `lem.normal-coord-euclidean` 法坐标的欧氏性

由 `prop.levi-civita-christoffel-formula`，$\Gamma^{k}_{ij}$ 本来就关于 $i,j$ 对称（无挠），故 $\Gamma^{k}_{ij}(p) = 0$。
**$\partial_{k}g_{ij}(p) = 0$。**
$$\partial_{k}g_{ij} = \langle \nabla_{\partial_{k}}\partial_{i},\partial_{j}\rangle+\langle \partial_{i},\nabla_{\partial_{k}}\partial_{j}\rangle = \Gamma^{\ell}_{ki}g_{\ell j}+\Gamma^{\ell}_{kj}g_{i\ell},$$
在 $p$ 处两个 $\Gamma$ 都为零，右端为零。∎
