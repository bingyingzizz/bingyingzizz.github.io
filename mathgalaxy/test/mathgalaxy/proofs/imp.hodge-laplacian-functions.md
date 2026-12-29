# 一形式的星与散度
`imp.hodge-laplacian-functions` · 推出 · strong 边 · 根 `../`

`def.hodge-laplacian` Hodge–de Rham Laplace 算子 + `def.codifferential` 余微分 + `def.hodge-star` Hodge 星号 + `prop.hodge-star-formula` Hodge 星号的局部公式 + `def.riemannian-gradient` 黎曼梯度 + `prop.divergence-calculus` 散度的坐标式与乘积律 + `def.laplace-beltrami` Laplace–Beltrami 算子 + `def.interior-product` 内乘 + `prop.interior-product-laws` 内乘的反导子律与坐标公式 + `def.form-pointwise-inner-product` 形式的逐点内积 → `prop.hodge-laplacian-functions` Hodge Laplace 的零次符号

零维时两个算子均为零。正维时局部选定定向；$\mathrm df$ 是 $\nabla_gf$ 的度量对偶。对任意一形式 $\beta$，因 $\beta\wedge\mathrm dV_g=0$，由内乘定义及 `prop.interior-product-laws` 的反导子律得到 $\beta\wedge\iota_{\nabla_gf}\mathrm dV_g=\beta(\nabla_gf)\mathrm dV_g$。再由 `def.riemannian-gradient` 中的度量对偶及 `def.form-pointwise-inner-product` 在一次形

> 续见 proofs/imp.hodge-laplacian-functions.2.md
