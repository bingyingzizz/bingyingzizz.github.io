# 逐块计算核维数的相邻差
`imp.jordan-uniqueness` · 推出 · strong 边 · 根 `../`

`thm.jordan-canonical-form` Jordan 标准形 + `thm.change-of-basis` 基变换与相似 → `cor.jordan-uniqueness` Jordan 型的唯一性

由 Jordan 标准形定理选取分块基。换基时 $(A-\lambda I)^k$ 也按同一矩阵共轭，故它的核经坐标变换同构，维数不变。

在大小为 $s$ 的 $J_s(\lambda)$ 中，减去 $\lambda I$ 就是沿链向前移一位，故第 $k$ 次幂的核由前 $\min(k,s)$ 个向量张成。其他特征值的块减去 $\lambda I$ 后上三角且对角元非零，从最后一行向上回代可知核为零，各次幂也无核。各块独立，所以 $d_k-d_{k-1}$ 恰好数出 $s\ge k$ 的块。再减去下一项差就得到大小恰为 $k$ 的块数。

相似矩阵的这些计数相同。反之，块数据相同时重排各链即可得到同一矩阵，由换基定理得原矩阵相似。

> 核维数的一阶差分给出大小至少为 $k$ 的块数。相邻两个这样的计数之差给出大小恰为 $k$ 的块数。
