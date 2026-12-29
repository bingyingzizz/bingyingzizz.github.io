# 列紧　`def.sequentially-compact`
列紧 / 序列紧
layer 8 · 定义 · 拓扑空间的基本语汇 · 拓扑学
[在星图里打开](../#n=def.sequentially-compact)　·　[节点索引](../index.md)

拓扑空间 $X$ **列紧**（序列紧），当且仅当 $X$ 中每个序列都有收敛到 $X$ 中的子列：

$$\forall\{x_n\} \subseteq X,\ \exists\{x_{n_k}\},\ \exists x \in X : x_{n_k} \to x.$$
这里 $n_1<n_2<\cdots$。收敛指 $x$ 的每个邻域都包含子列中除有限项外的所有项。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.sequentially-compact.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.sequentially-compact.3.md)

refs: R. Sharifi, Point-Set Topology, Definition 1.5.5, p. 18（序列收敛）；Engelking, General Topology, Ch. 3 §3.10；Munkres, Topology, §28

## 说明
子列必须收敛到空间内的点。度量空间的情形见 `thm.metric-compact-equiv`。一般空间的反例见 `prop.compact-vs-sequential`。

引用：`def.sequentially-compact`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
