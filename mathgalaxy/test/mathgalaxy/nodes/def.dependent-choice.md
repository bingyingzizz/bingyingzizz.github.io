# 依赖选择原理　`def.dependent-choice`
依赖选择原理（DC）
layer 3 · 定义 · 选择原理 · 序理论+集合论
[在星图里打开](../#n=def.dependent-choice)　·　[节点索引](../index.md)

相关性质与结果 · [选择公理推出依赖选择](./prop.choice-implies-dc.md)

**依赖选择原理**断言，对非空集合 $A$ 上的二元关系 $R$，若每个 $x\in A$ 都至少有一个后继 $y\in A$ 满足 $xRy$，则从任意给定的 $x_0\in A$ 出发，都有序列 $(x_n)_{n\in\mathbb N}$ 满足 $x_n R x_{n+1}$。

## 为什么成立（入边，证明在 proofs/）
- [`def.rel`](../nodes/def.rel.md) 关系：用到了定义 关系　[proofs/dep.dc-relation.md](../proofs/dep.dc-relation.md)

- …另有入边，续页见 [第 2 页](./def.dependent-choice.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.dependent-choice.3.md)

refs: A. Marks, Set Theory (2026-01-31), Exercise 4.26, p. 22, n. 11（下降链形式）

> 说明见 `notes/def.dependent-choice.md`

引用：`def.dependent-choice`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
