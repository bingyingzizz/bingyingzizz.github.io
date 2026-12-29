# Jordan 型的唯一性　`cor.jordan-uniqueness`
Jordan 块的唯一性与计数
layer 34 · 推论 · 特征值与 Jordan 型 · 抽象代数
[在星图里打开](../#n=cor.jordan-uniqueness)　·　[节点索引](../index.md)

所属主题 · [Jordan 块](./def.jordan-block.md)

设 $A$ 的特征多项式在底域分裂。对每个特征值 $\lambda$ 记 $d_k=\dim\ker(A-\lambda I)^k$，$d_0=0$。对每个整数 $k\ge1$，对应于 $\lambda$ 的大小至少为 $k$ 的 Jordan 块有 $d_k-d_{k-1}$ 个，大小恰为 $k$ 的有 $2d_k-d_{k-1}-d_{k+1}$ 个。两个特征多项式均分裂的矩阵相似，当且仅当各特征值对应的块大小与重数都相同。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./cor.jordan-uniqueness.2.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 8.44–8.46, §8C Exercise 13 (number of nilpotent blocks)；Hoffman and Kunze, Linear Algebra, 2nd ed., §§6.8, 7.3

## 说明
取 $k=1$ 可见，对应于一个特征值的块总数就是几何重数。

引用：`cor.jordan-uniqueness`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
