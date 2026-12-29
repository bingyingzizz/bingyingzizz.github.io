# 子集　`def.subset`
子集 / 真子集
layer 0 · 定义 · 集合的构造 · 集合论
[在星图里打开](../#n=def.subset)　·　[节点索引](../index.md)

特例 · [乘性子集](./def.multiplicative-subset.md)
相关性质与结果 · [包含关系与两边互包判据](./prop.subset-laws.md)

设 $A$、$B$ 是集合。

- **$A$ 是 $B$ 的子集**（记 $A \subseteq B$）：$\forall x ( x \in A \to x \in B )$
- **$A$ 是 $B$ 的真子集**（记 $A \subset B$）：$A \subseteq B$ 且 $A \ne B$。

基本性质见 `prop.subset-laws`。

## 它能推出什么 / 谁在用它
- 被 [`prop.power-set-existence`](../nodes/prop.power-set-existence.md) 幂集的存在与唯一性 用
- 被 [`thm.binunion`](../nodes/thm.binunion.md) 二元并存在 用

## English abstract · **draft** · machine-drafted, pending author review; Chinese is authoritative
> English abstract 续见 [第 2 页](./def.subset.2.md)

refs: Math 521 (UW–Madison, Spring 2010), §4.2, p. 8

- …另有出边，续页见 [第 3 页](./def.subset.3.md)

## 说明
子集关系与隶属关系不同。例如空集是自身的子集，却不是自身的元素。

引用：`def.subset`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
