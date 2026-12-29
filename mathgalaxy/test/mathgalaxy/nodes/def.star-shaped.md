# 星形集　`def.star-shaped`
星形集：存在一个能看见全集合的点
layer 10 · 定义 · Hilbert 空间 · 泛函分析
[在星图里打开](../#n=def.star-shaped)　·　[节点索引](../index.md)

设 $V$ 是实向量空间，$S \subseteq V$。称 $S$ 为**星形集**，若存在 $x_{0} \in S$，使对每个 $x \in S$ 与 $t \in [0,1]$，

$$(1-t)x_{0} + t x \in S.$$

这样的 $x_{0}$ 叫 $S$ 的一个**星点**（star center）。

## 为什么成立（入边，证明在 proofs/）
- [`def.star-shaped-at-point`](../nodes/def.star-shaped-at-point.md) 关于一点的星形集：用到了定义 关于一点的星形集　[proofs/dep.star-ssap.md](../proofs/dep.star-ssap.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 2 页](./def.star-shaped.2.md)

refs: G. Hansen et al., Starshaped sets, Aequationes Math. 94 (2020), §4（原文在欧氏空间中定义，线段条件同样适用于实向量空间）

> 说明见 `notes/def.star-shaped.md`

引用：`def.star-shaped`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
