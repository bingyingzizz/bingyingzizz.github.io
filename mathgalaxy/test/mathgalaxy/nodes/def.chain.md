# 链　`def.chain`
链 / 反链
layer 5 · 定义 · 序结构 · 序理论
[在星图里打开](../#n=def.chain)　·　[节点索引](../index.md)

设 $(P, \preceq )$ 是偏序集，$C \subseteq P$。

**$C$ 是链**（也叫全序子集），当且仅当 $C$ 中任意两个元素都可比：

$$\forall x, y \in C ( x \preceq y \vee  y \preceq x )$$

**$C$ 是反链**，当且仅当 $C$ 中任意两个不同元素都不可比。

按这两个定义，$\emptyset$ 与单点集既是链，也是反链。

## 为什么成立（入边，证明在 proofs/）
- [`def.poset`](../nodes/def.poset.md) 偏序集：用到了定义 偏序集　[proofs/def-link.chain-poset.md](../proofs/def-link.chain-poset.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.chain.3.md)

refs: A. Marks, Set Theory (2026-01-31), Definition 8.1

- …另有入边，续页见 [第 2 页](./def.chain.2.md)

## 说明
包含给定链的极大链见 `thm.hausdorff`，从链的上界推出偏序集有极大元见 `lem.zorn`。

引用：`def.chain`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
