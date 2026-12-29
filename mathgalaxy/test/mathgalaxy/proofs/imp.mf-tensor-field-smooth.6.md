# 由切向量和余向量的换卡公式构造张量丛
`imp.mf-tensor-field-smooth` · 推出 · strong 边 · 根 `../`

`def.tensor-field` 张量场 + `def.tensor-product-vs` 张量积（向量空间） + `def.cotangent-bundle` 余切丛 + `prop.tangent-bundle-smooth` 切丛的光滑结构 + `thm.tensor-universal-property` 张量积的万有性质 + `lem.bundle-structure-from-trivializations` 由局部纤维坐标构造向量丛 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 → `prop.tensor-bundle-smooth` 张量丛的换卡公式

**光滑截面就是分量光滑。** 由 $\Phi$ 的定义，截面 $T$ 光滑当且仅当每个分量函数 $T^{i_{1}\cdots i_{r}}_{\ \ j_{1}\cdots j_{s}}$ 在卡上光滑。换卡时分量列乘以光滑矩阵 $J_{r,s}$，所以在某个覆盖图册中光滑就推出在每张卡中光滑。∎

函数、向量场、微分形式、度量与曲率张量都是相应类型的张量丛的截面。
