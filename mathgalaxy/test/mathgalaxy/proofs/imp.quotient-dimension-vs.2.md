# 用补空间表示商空间
`imp.quotient-dimension-vs` · 推出 · strong 边 · 根 `../`

`prop.subspace-complement` 补空间的存在与商空间的实现 + `thm.dimension` 维数良定义 + `prop.basis-unique-expansion` 基的唯一表示判据 + `prop.isomorphism-dimension` 同构的维数判据 + `prop.direct-sum-criterion` 直和的唯一分解判据 → `prop.quotient-dimension-vs` 商空间的维数

由 `thm.dimension`，分别取 $U,W$ 的基 $B,C$。两基不含零向量且 $U\cap W=\{0\}$，所以两基不交。由直和的唯一分解判据，每个向量可唯一分成属于 $U,W$ 的两部分。各部分在相应的基上都有唯一的有限支撑展开，合起来便是原向量在 $B\cup C$ 上的唯一展开。由 `prop.basis-unique-expansion`，$B\cup C$ 是 $V$ 的基。按维数的定义取基数就得到等式。

> 续见 proofs/imp.quotient-dimension-vs.3.md
