# Jordan 块　`def.jordan-block`
Jordan 块与 Jordan 链
layer 10 · 定义 · 特征值与 Jordan 型 · 抽象代数
[在星图里打开](../#n=def.jordan-block)　·　[节点索引](../index.md)

相关性质与结果 · [Jordan 型的唯一性](./cor.jordan-uniqueness.md)

设 $T:V\to V$ 为域 $K$ 上的线性算子，$\lambda\in K$，$s\ge1$。对角线为 $\lambda$、紧邻对角线的上方为 $1$、其余位置为零的 $s$ 阶矩阵记为 $J_s(\lambda)$，称为 **Jordan 块**。一列线性无关的向量 $v_1,\ldots,v_s$ 称为对应的 **Jordan 链**，若
$$(T-\lambda I)v_1=0,\qquad (T-\lambda I)v_j=v_{j-1}\quad(2\le j\le s).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.jordan-block.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.jordan-block.3.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 8.44 (Jordan basis)；Hoffman and Kunze, Linear Algebra, 2nd ed., §§6.8, 7.3

## 说明
按链首到链尾排列，矩阵的第 $j$ 列记录第 $j$ 个向量的像。

引用：`def.jordan-block`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
