# Riemann 曲率张量　`def.curvature-tensor`　·　说明
根 `../`

这里采用 $R_{ijk\ell}=\langle R(\partial_i,\partial_j)\partial_k,\partial_\ell\rangle$。若改用 $R'(X,Y)Z=R(Y,X)Z$，则整个算子变号，坐标表达式中的两项导数和两项乘积都要反号。比较分量前还须核对四个指标的顺序。

有限阶情形按上述坐标公式理解：度量系数为 $C^2$ 时联络系数为 $C^1$，曲率分量连续；特别适用于 $C^3$ 正则曲面片上的诱导度量。光滑联络在一般黎曼流形上的存在唯一性见 `prop.levi-civita-connection`。

**与向量丛曲率的关系。** 在光滑黎曼流形上，把 Levi-Civita 联络视为切丛 $TM$ 上的 `def.vector-bundle-connection`。其外协变微分平方为曲率 $F=\nabla^2$；对切丛截面 $Z$ 和向量场 $X,Y$ 逐槽代入外协变微分的定义，即
$$F(X,Y)Z=\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ-\nabla_{[X,Y]}Z=R(X,Y)Z.$$
因此在光滑情形这里是切丛的 Levi-Civita 联络的曲率。一般向量丛联络的曲率并不自动满足黎曼曲率张量的全部度量对称性；有限正则性仍按原坐标公式理解。
