# 矩阵的加法与乘法　`def.matrix-operations`
矩阵的加法、数乘与乘法
layer 9 · 定义 · 矩阵与行列式 · 抽象代数
[在星图里打开](../#n=def.matrix-operations)　·　[节点索引](../index.md)

设 $K$ 是含幺环，$c\in K$ 为左乘标量，$A = (a_{ij})$、$B = (b_{ij})$ 同型（都是 $m \times n$）。

**加法与数乘**（逐分量）：

$$(A + B)_{ij} := a_{ij} + b_{ij}, \qquad (cA)_{ij} := c\,a_{ij}$$

**乘法**：设 $A \in M_{m \times n}(K)$、$B \in M_{n \times p}(K)$，则 $AB \in M_{m \times p}(K)$ 定义为

$$(AB)_{ij} := \sum_{k=1}^{n} a_{ik} b_{kj}$$

（$A$ 的列数必须等于 $B$ 的行数，否则不定义。）

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.matrix-operations.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.matrix-operations.3.md)

refs: Horn–Johnson, Matrix Analysis, 2nd ed., §0.2.4, p. 6 (over a field)；K. Hoffman and R. Kunze, Linear Algebra, 2nd ed., §1.5, p. 17；§2.1, Example 2, pp. 29–30（域上的乘法、加法与数乘）

> 说明见 `notes/def.matrix-operations.md`

引用：`def.matrix-operations`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
