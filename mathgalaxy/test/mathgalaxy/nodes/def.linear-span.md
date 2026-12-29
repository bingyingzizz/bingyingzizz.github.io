# 线性张成　`def.linear-span`
线性组合、张成空间与生成集
layer 9 · 定义 · 向量空间与基 · 抽象代数
[在星图里打开](../#n=def.linear-span)　·　[节点索引](../index.md)

设 $K$ 是域，$V$ 是 $K$ 上的向量空间，$S \subseteq V$。

取 $n\ge0$、$v_1,\ldots,v_n\in S$ 与 $c_1,\ldots,c_n\in K$，形如 $\sum_{i=1}^n c_iv_i$ 的向量称为 $S$ 中向量的**线性组合**。线性组合总是有限和，空和为零。所有这样的线性组合组成的集合记作 $\operatorname{span} S$，称为 $S$ 的**张成空间**，所以 $\operatorname{span}\emptyset=\{0\}$。

若 $\operatorname{span}S=V$，称 $S$ **生成** $V$，亦称 $S$ 为 $V$ 的生成集。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.linear-span.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.linear-span.3.md)

refs: M. Drake (lecturer), S. Das (notes), MIT 18.102 Introduction to Functional Analysis, Spring 2024, Definition 3.8, p. 14（有限向量组实复情形；这里只按有限支撑推广任意域与集合）

> 说明见 `notes/def.linear-span.md`

引用：`def.linear-span`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
