# 拓扑闭包　`def.closure`
拓扑空间中集合的闭包
layer 4 · 定义 · 拓扑空间的基本语汇 · 拓扑学
[在星图里打开](../#n=def.closure)　·　[节点索引](../index.md)

设 $(X,\mathcal T)$ 是拓扑空间，$A\subseteq X$。$A$ 的 **闭包** 定义为所有包含 $A$ 的闭集之交，记作

$$\overline A=\bigcap\{F\subseteq X:A\subseteq F,\ X\setminus F\in\mathcal T\}.$$

## 它能推出什么 / 谁在用它
- 被 [`def.dense-subset`](../nodes/def.dense-subset.md) 拓扑稠密性 用

- …另有出边，续页见 [第 3 页](./def.closure.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.closure.2.md)

refs: R. Sharifi, Point-Set Topology, §1.4, Definition 1.4.1, p. 15, https://www.math.ucla.edu/~sharifi/notes/topology.pdf

## 说明
最小闭超集及邻域判据见 `prop.closed-closure-laws`；第一可数空间中的序列刻画见 `prop.first-countable-closure`。闭包依赖于环境空间的拓扑；子空间中的闭包须按其子空间拓扑计算。

引用：`def.closure`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
