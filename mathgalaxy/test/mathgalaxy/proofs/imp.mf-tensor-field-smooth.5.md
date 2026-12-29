# 由切向量和余向量的换卡公式构造张量丛
`imp.mf-tensor-field-smooth` · 推出 · strong 边 · 根 `../`

`def.tensor-field` 张量场 + `def.tensor-product-vs` 张量积（向量空间） + `def.cotangent-bundle` 余切丛 + `prop.tangent-bundle-smooth` 切丛的光滑结构 + `thm.tensor-universal-property` 张量积的万有性质 + `lem.bundle-structure-from-trivializations` 由局部纤维坐标构造向量丛 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 → `prop.tensor-bundle-smooth` 张量丛的换卡公式

由 `lem.matrix-inverse-regularity`，Jacobi 矩阵的逆光滑；各张量积矩阵元是因子矩阵元的有限乘积，故 $J_{r,s}$ 光滑。上述局部坐标给出逐纤维线性同构，转移矩阵由坐标变换复合得到。由 `lem.bundle-structure-from-trivializations`，这些坐标定义唯一的光滑向量丛结构。

> 续见 proofs/imp.mf-tensor-field-smooth.6.md
