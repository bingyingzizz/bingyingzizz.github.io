# 由切向量和余向量的换卡公式构造张量丛
`imp.mf-tensor-field-smooth` · 推出 · strong 边 · 根 `../`

`def.tensor-field` 张量场 + `def.tensor-product-vs` 张量积（向量空间） + `def.cotangent-bundle` 余切丛 + `prop.tangent-bundle-smooth` 切丛的光滑结构 + `thm.tensor-universal-property` 张量积的万有性质 + `lem.bundle-structure-from-trivializations` 由局部纤维坐标构造向量丛 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 → `prop.tensor-bundle-smooth` 张量丛的换卡公式

转移映射的作用是 $(x,\xi) \mapsto \bigl(\psi\varphi^{-1}(x),\ J_{r,s}(x)\,\xi\bigr)$，其中 $J_{r,s}$ 是 Jacobi 矩阵 $J=\partial y/\partial x$ 的 $r$ 次张量积与 $(J^{-1})^{\mathsf T}$ 的 $s$ 次张量积（$r$ 个上标按切向量的方式变，$s$ 个下标按余向量的方式变；取 $y=2x$ 时 $J=2$，$(1,0)$ 分量乘 $2$、$(0,1)$ 分量乘 $1/2$；对称群置换指标带来的重排只是固定的线性重编号）。上标使用 `prop.tangent-bundle-smooth` 中的换卡矩阵，下标的变

> 续见 proofs/imp.mf-tensor-field-smooth.4.md
