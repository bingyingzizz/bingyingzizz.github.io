# 序列空间　`def.sequential-space`
序列空间（由收敛序列检测闭集）
layer 8 · 定义 · 拓扑空间的基本语汇 · 拓扑学
[在星图里打开](../#n=def.sequential-space)　·　[节点索引](../index.md)

拓扑空间 $X$ 称为**序列空间**，若对子集 $A\subseteq X$，$A$ 在 $X$ 中是闭集当且仅当对每个在 $A$ 中取值、在 $X$ 中收敛至 $x$ 的序列 $(x_n)$，有 $x\in A$。这里序列收敛指 $x$ 的每个开邻域都包含除有限多项外的所有项。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.sequential-space.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./def.sequential-space.4.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025), §2.3.1, Examples 2, p. 51 (definition of sequential space)

## 说明
这不同于要求每个闭包中的点都是 $A$ 中某个序列的极限；后一判据对于第一可数空间成立，见 `prop.first-countable-closure`。序列空间是紧生成空间的一个来源，见 `ex.cg-examples`。

引用：`def.sequential-space`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
