# 指标族的笛卡尔积　`def.indexed-product`
指标族的笛卡尔积
layer 5 · 定义 · 集合的构造 · 集合论
[在星图里打开](../#n=def.indexed-product)　·　[节点索引](../index.md)

一般概念 · [积 / 余积](./def.product.md)
特例 · [笛卡尔积](./def.cartesian-product.md)
相关性质与结果 · [任意族笛卡尔积存在](./thm.arbitrary-product.md)

设 $I$ 为集合，$(A_i)_{i\in I}$ 为集合族。它的**笛卡尔积**由该指标族的选择函数组成：
$$\prod_{i\in I}A_i:=\{f:I\to\bigcup_{i\in I}A_i\mid\forall i\in I,\ f(i)\in A_i\}.$$
对 $j\in I$，第 $j$ 个投影为 $\pi_j(f)=f(j)$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.indexed-product.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.indexed-product.3.md)

refs: T. Leinster, Basic Category Theory, arXiv:1612.09375v2, §3.1, pp. 68–69, Products and Sets of functions

> 说明见 `notes/def.indexed-product.md`

引用：`def.indexed-product`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
