# 积拓扑　`def.product-topology`
积拓扑与乘积空间
layer 6 · 定义 · 拓扑空间的基本语汇 · 拓扑学
[在星图里打开](../#n=def.product-topology)　·　[节点索引](../index.md)

一般概念 · [积 / 余积](./def.product.md)
相关性质与结果 · [积拓扑的坐标判据](./prop.product-continuity.md)

设 $(X_i,\mathcal T_i)_{i\in I}$ 为一族拓扑空间。$\prod_{i\in I} X_i$ 上的**积拓扑**以满足下列条件的所有集合 $\prod_{i\in I} U_i$ 为基：

- 每个 $U_i$ 都属于 $\mathcal T_i$；
- 仅有有限多个 $i$ 满足 $U_i\ne X_i$。

## 它能推出什么 / 谁在用它
- 被 [`prop.compact-vs-sequential`](../nodes/prop.compact-vs-sequential.md) 紧与列紧的双向反例 用

- …另有出边，续页见 [第 3 页](./def.product-topology.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.product-topology.2.md)

refs: Engelking, General Topology, Ch. 2 §2.3；Munkres, Topology

## 说明
坐标投影、连续性和收敛的关系见 `prop.product-continuity`。

引用：`def.product-topology`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
