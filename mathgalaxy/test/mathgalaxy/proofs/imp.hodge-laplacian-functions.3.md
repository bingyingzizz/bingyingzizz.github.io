# 一形式的星与散度
`imp.hodge-laplacian-functions` · 推出 · strong 边 · 根 `../`

`def.hodge-laplacian` Hodge–de Rham Laplace 算子 + `def.codifferential` 余微分 + `def.hodge-star` Hodge 星号 + `prop.hodge-star-formula` Hodge 星号的局部公式 + `def.riemannian-gradient` 黎曼梯度 + `prop.divergence-calculus` 散度的坐标式与乘积律 + `def.laplace-beltrami` Laplace–Beltrami 算子 + `def.interior-product` 内乘 + `prop.interior-product-laws` 内乘的反导子律与坐标公式 + `def.form-pointwise-inner-product` 形式的逐点内积 → `prop.hodge-laplacian-functions` Hodge Laplace 的零次符号

$\Delta_{\mathrm H} f=\delta\mathrm df=-*\mathrm d*\mathrm df=-*((\operatorname{div}_g\nabla_gf)\mathrm dV_g)=-\Delta_g f.$
末步用 `prop.hodge-star-formula` 在正向标准正交余标架上的顶次公式 $*\mathrm dV_g=1$。此计算不依赖局部定向，故在任意黎曼流形上成立。
