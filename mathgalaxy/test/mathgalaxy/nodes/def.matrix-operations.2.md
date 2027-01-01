# 矩阵的加法与乘法　`def.matrix-operations`　·　续页（第 2 页）
[在星图里打开](../#n=def.matrix-operations)　·　第 1 页 [nodes/def.matrix-operations.md](./def.matrix-operations.md)

## 陈述（续）
设 $K$ 是含幺环，$c\in K$ 为左乘标量，$A = (a_{ij})$、$B = (b_{ij})$ 同型（都是 $m \times n$）。

**加法与数乘**（逐分量）：

$$(A + B)_{ij} := a_{ij} + b_{ij}, \qquad (cA)_{ij} := c\,a_{ij}$$

**乘法**：设 $A \in M_{m \times n}(K)$、$B \in M_{n \times p}(K)$，则 $AB \in M_{m \times p}(K)$ 定义为

$$(AB)_{ij} := \sum_{k=1}^{n} a_{ik} b_{kj}$$

（$A$ 的列数必须等于 $B$ 的行数，否则不定义。）

允许零行或零列，逐分量运算在空指标上唯一确定。若中间维数 $n=0$，上式中的空和为 $K$ 的零元；$I_0$ 为唯一的 $0\times0$ 空矩阵，矩阵乘法把它作为零维对象的恒等矩阵。

> 续见 [nodes/def.matrix-operations.3.md](./def.matrix-operations.3.md)
