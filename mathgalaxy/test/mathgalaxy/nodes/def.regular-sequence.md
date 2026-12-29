# 正则序列　`def.regular-sequence`
正则序列
layer 17 · 定义 · 相干对偶 · 解析空间
[在星图里打开](../#n=def.regular-sequence)　·　[节点索引](../index.md)

设 $R$ 为交换含幺环，$M$ 为其上的含幺模。有限有序序列 $s_1,\ldots,s_c\in R$ 称为 $M$-正则序列，若对每个 $1\le i\le c$，乘法 $s_i$ 在商模 $M/(s_1,\ldots,s_{i-1})M$ 上单射，且 $M/(s_1,\ldots,s_c)M\ne0$。取 $M=R$ 得环上的正则序列。

## 它能推出什么 / 谁在用它
- 被 [`thm.coherent-duality`](../nodes/thm.coherent-duality.md) 仿射相干对偶 用

- …另有出边，续页见 [第 3 页](./def.regular-sequence.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.regular-sequence.2.md)

refs: The Stacks Project, Definition 10.68.1, https://stacks.math.columbia.edu/tag/0AUH

## 说明
空序列在 $M\ne0$ 时正则。部分文献省去末商非零条件；Koszul 正合性的证明只需逐次乘法单射。当在闭子概形的点附近使用此概念时，生成元在相应素理想中。

引用：`def.regular-sequence`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
