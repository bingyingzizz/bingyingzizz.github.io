# Cartan 公式与坐标乘积展开
`imp.divergence-calculus` · 推出 · strong 边 · 根 `../`

`def.divergence` 散度 + `thm.cartan-formula` Cartan 公式 + `def.interior-product` 内乘 + `prop.riemannian-volume-form` 黎曼体积形式存在唯一性 + `prop.exterior-derivative-manifold` 外微分的良定性与运算律 + `prop.levi-civita-connection` Levi-Civita 联络存在唯一性 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `def.determinant` 行列式 + `prop.adjugate-identity` 古典伴随矩阵恒等式 → `prop.divergence-calculus` 散度的坐标式与乘积律

$\partial_j\det G=(\det G)\sum_{i,\ell}g^{i\ell}\partial_jg_{i\ell}$。因此 $w^{-1}\partial_jw=\sum_i\Gamma^i_{ij}$。对线性映射 $v\mapsto\nabla_vX$ 取迹，得到 $\sum_i\partial_iX^i+\sum_{i,j}\Gamma^i_{ij}X^j=w^{-1}\sum_i\partial_i(wX^i)$，即散度。零维时迹为零。
