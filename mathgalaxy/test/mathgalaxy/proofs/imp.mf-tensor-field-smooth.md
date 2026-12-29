# 由切向量和余向量的换卡公式构造张量丛
`imp.mf-tensor-field-smooth` · 推出 · strong 边 · 根 `../`

`def.tensor-field` 张量场 + `def.tensor-product-vs` 张量积（向量空间） + `def.cotangent-bundle` 余切丛 + `prop.tangent-bundle-smooth` 切丛的光滑结构 + `thm.tensor-universal-property` 张量积的万有性质 + `lem.bundle-structure-from-trivializations` 由局部纤维坐标构造向量丛 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 → `prop.tensor-bundle-smooth` 张量丛的换卡公式

**先把逐点的事说清。** 对固定 $p$，$T^{(r,s)}_{p}M = \bigl(T_{p}M\bigr)^{\otimes r} \otimes \bigl(T_{p}^{\ast}M\bigr)^{\otimes s}$，它与以 $r$ 个余向量和 $s$ 个向量为自变量的标量值多重线性型空间自然同构（纯张量按各槽配对后相乘，由张量积的泛性质线性延拓。取基与对偶基，所得坐标多重线性型在对应基元组上为一，在其余基元组上为零，故构成基）。

维数 $n^{r+s}$。

**两种基本类型。**

> 续见 proofs/imp.mf-tensor-field-smooth.2.md
