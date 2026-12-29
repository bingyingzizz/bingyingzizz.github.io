# 子空间拓扑　`def.subspace-topology`
子空间拓扑
layer 3 · 定义 · 拓扑空间的基本语汇 · 拓扑学
[在星图里打开](../#n=def.subspace-topology)　·　[节点索引](../index.md)

相关性质与结果 · [子空间拓扑的传递性](./prop.subspace-transitive.md) · [子空间拓扑的映射判据](./prop.subspace-continuity.md)

设 $(X, \mathcal{T})$ 是拓扑空间，$Y \subseteq X$。$Y$ 上的**子空间拓扑**取

$$\mathcal{T}_{Y} := \{\, U \cap Y : U \in \mathcal{T} \,\}$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.subspace-topology.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.subspace-topology.3.md)

refs: Engelking, General Topology, Ch. 2 §2.1；Munkres, Topology

## 说明
相对闭性取决于环境。例如 $(0,1)$ 在自身中闭，在 $\mathbb R$ 中却不闭。嵌套子空间的拓扑和紧性见 `prop.subspace-transitive`，子空间的映射判据见 `prop.subspace-continuity`。

引用：`def.subspace-topology`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
