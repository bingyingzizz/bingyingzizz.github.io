# 转置　`def.transpose`
矩阵的转置与它的性质
layer 9 · 定义 · 内积空间与正交性 · 抽象代数
[在星图里打开](../#n=def.transpose)　·　[节点索引](../index.md)

相关性质与结果 · [转置的运算律](./prop.transpose-laws.md)

设 $K$ 是含幺环，$A=(a_{ij})\in M_{m\times n}(K)$。矩阵 $A$ 的**转置**是 $A^{\mathsf T}\in M_{n\times m}(K)$，其中 $(A^{\mathsf T})_{ij}=a_{ji}$。

## 为什么成立（入边，证明在 proofs/）
- [`def.matrix`](../nodes/def.matrix.md) 矩阵：用到了定义 矩阵　[proofs/dep.ln-transpose-matrix.md](../proofs/dep.ln-transpose-matrix.md)

## 它能推出什么 / 谁在用它
- 被 [`prop.dual-map-transpose`](../nodes/prop.dual-map-transpose.md) 对偶映射的矩阵是转置矩阵 用

refs: S. Axler, Linear Algebra Done Right, 4th ed., §3F, Transpose of a matrix

- …另有出边，续页见 [第 2 页](./def.transpose.2.md)

## 说明
转置只交换行列指标。复矩阵的共轭转置还要对每一项取复共轭。

引用：`def.transpose`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
