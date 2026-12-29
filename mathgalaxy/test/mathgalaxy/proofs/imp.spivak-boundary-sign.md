# 逐面算行列式 $\implies$ 代数边界就是诱导定向的边界
`imp.spivak-boundary-sign` · 推出 · strong 边 · 根 `../`

`def.boundary-operator` 方块链边界算子 + `def.boundary-orientation` 边界的诱导定向 → `prop.boundary-sign-convention` 边界的符号约定

在 $x^i=\alpha$ 处取外向向量 $(2\alpha-1)e_i$。把它排在剩余坐标向量 $e_1,\ldots,\widehat e_i,\ldots,e_n$ 之前，所得矩阵相对标准基的行列式为 $(2\alpha-1)(-1)^{i-1}=(-1)^{i+\alpha}$。由外向在前的规则，这就是面的定向符号，与边界算子的系数一致。一维时两个端点分别取负号与正号。保向且保内侧的局部参数化，其可逆导数把外向向量送到外向向量，保持环境定向，故保留同一判据。
