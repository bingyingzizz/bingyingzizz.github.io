# Cartan 公式与坐标乘积展开
`imp.divergence-calculus` · 推出 · strong 边 · 根 `../`

`def.divergence` 散度 + `thm.cartan-formula` Cartan 公式 + `def.interior-product` 内乘 + `prop.riemannian-volume-form` 黎曼体积形式存在唯一性 + `prop.exterior-derivative-manifold` 外微分的良定性与运算律 + `prop.levi-civita-connection` Levi-Civita 联络存在唯一性 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `def.determinant` 行列式 + `prop.adjugate-identity` 古典伴随矩阵恒等式 → `prop.divergence-calculus` 散度的坐标式与乘积律

**联络表达式。** 对正维情形使用 `prop.levi-civita-christoffel-formula` 中 Levi-Civita 联络的坐标公式。由逆度量矩阵的对称性，求和中的第一与第三项抵消，故 $\sum_i\Gamma^i_{ij}=\frac12\sum_{i,\ell}g^{i\ell}\partial_jg_{i\ell}$。按行列式的逐行多线性对 $G=(g_{i\ell})$ 求导，每项是相应代数余子式乘 $\partial_jg_{i\ell}$；由古典伴随恒等式 $\operatorname{adj}G=(\det G)G^{-1}$，得 

> 续见 proofs/imp.divergence-calculus.4.md
