# 迹　`def.trace`
迹 $\operatorname{tr} A$
layer 9 · 定义 · 特征值与 Jordan 型 · 抽象代数
[在星图里打开](../#n=def.trace)　·　[节点索引](../index.md)

对方阵 $A = (a_{ij}) \in M_n(K)$，定义**迹**为对角线之和：

$$\operatorname{tr} A := \sum_{i=1}^{n} a_{ii}$$

## 为什么成立（入边，证明在 proofs/）
- [`def.matrix`](../nodes/def.matrix.md) 矩阵：用到了定义 矩阵　[proofs/dep.charpoly-trace.md](../proofs/dep.charpoly-trace.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 2 页](./def.trace.2.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 8.47, 8.50–8.51 (real and complex cases)；Hoffman–Kunze, Linear Algebra, Ch. 6

## 说明
有限维空间上线性算子的迹是它在任一组有序基下的矩阵的迹。零维时取空和，迹为零。相似不变性见 `prop.trace-basic`，缩并的解释见 `prop.trace-contraction`。

引用：`def.trace`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
