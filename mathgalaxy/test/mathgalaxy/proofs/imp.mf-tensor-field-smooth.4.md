# 由切向量和余向量的换卡公式构造张量丛
`imp.mf-tensor-field-smooth` · 推出 · strong 边 · 根 `../`

`def.tensor-field` 张量场 + `def.tensor-product-vs` 张量积（向量空间） + `def.cotangent-bundle` 余切丛 + `prop.tangent-bundle-smooth` 切丛的光滑结构 + `thm.tensor-universal-property` 张量积的万有性质 + `lem.bundle-structure-from-trivializations` 由局部纤维坐标构造向量丛 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 → `prop.tensor-bundle-smooth` 张量丛的换卡公式

换可直接从配对读出。若同一余向量在两张图中的分量列是 $a,b$，则对每个切向量分量列 $v$ 都有 $b^{\mathsf T}Jv=a^{\mathsf T}v$。因此 $J^{\mathsf T}b=a$，即 $b=(J^{-1})^{\mathsf T}a$。

> 续见 proofs/imp.mf-tensor-field-smooth.5.md
