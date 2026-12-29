# 乘性子集　`def.multiplicative-subset`
交换环的乘性子集
layer 8 · 定义 · 环、理想与局部化 · 抽象代数
[在星图里打开](../#n=def.multiplicative-subset)　·　[节点索引](../index.md)

一般概念 · [子集](./def.subset.md)

设 $R$ 是有乘法单位元的交换环，允许零环。若子集 $S\subseteq R$ 满足 $1\in S$，并且对任意 $s,t\in S$ 都有 $st\in S$，就称 $S$ 是 $R$ 的**乘性子集**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.multiplicative-subset.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.multiplicative-subset.3.md)

refs: The Stacks Project, Commutative Algebra, version c3044306, §2, p. 4 (Tag 00AQ), §9, Definition 9.1, p. 14 (Tag 00CN)

## 说明
不要求排除零。例如 $\{1\}$ 与 $R$ 都是乘性子集。以 $S$ 为分母集的构造见 `def.ring-localization`。若 $0\in S$，所得局部化为零环，见 `prop.commutative-ring-localization`。

引用：`def.multiplicative-subset`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
