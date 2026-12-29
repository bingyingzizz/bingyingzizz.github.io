# 良序集　`def.wellorder`
良序集
layer 6 · 定义 · 序结构 · 序理论
[在星图里打开](../#n=def.wellorder)　·　[节点索引](../index.md)

一般概念 · [全序集](./def.total-order.md)
相关性质与结果 · [良序的初始段引理](./lem.wellorder-initial-segment.md) · [良序与严格递减序列](./prop.wellorder-descent.md)

全序集 $(W,\preceq)$ 是**良序集**，如果每个非空子集都有最小元，即
$$\forall A\subseteq W\ (A\ne\emptyset\implies\exists a\in A\ \forall x\in A,\ a\preceq x).$$

## 为什么成立（入边，证明在 proofs/）
- [`def.total-order`](../nodes/def.total-order.md) 全序集：用到了定义 全序集　[proofs/def-link.wellorder-poset.md](../proofs/def-link.wellorder-poset.md)

- …另有入边，续页见 [第 2 页](./def.wellorder.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.wellorder.3.md)

refs: A. Marks, Set Theory (2026-01-31), §3, p. 15, Wellorderings

> 说明见 `notes/def.wellorder.md`

引用：`def.wellorder`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
