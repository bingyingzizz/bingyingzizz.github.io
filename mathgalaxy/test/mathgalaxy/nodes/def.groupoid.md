# 群胚　`def.groupoid`
群胚
layer 7 · 定义 · 范畴与图 · 范畴论
[在星图里打开](../#n=def.groupoid)　·　[节点索引](../index.md)

一般概念 · [范畴](./def.category.md)
特例 · [基本群胚](./def.fundamental-groupoid.md)

若范畴 $\mathcal G$ 的每个态射都是同构，就称 $\mathcal G$ 为**群胚**。具体地，对每个 $f:x\to y$ 都有 $f^{-1}:y\to x$，满足
$$f^{-1}\circ f=\mathrm{id}_x,\qquad f\circ f^{-1}=\mathrm{id}_y.$$
不同对象之间可以没有态射。

## 为什么成立（入边，证明在 proofs/）
- [`def.category`](../nodes/def.category.md) 范畴：用到了定义 范畴　[proofs/dep.groupoid-uses-category.md](../proofs/dep.groupoid-uses-category.md)

- …另有入边，续页见 [第 2 页](./def.groupoid.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.groupoid.3.md)

refs: The Stacks Project, §4.2 (Tag 0013), Definition 4.2.5 and Example 4.2.6；O. Antolín Camarena, The van Kampen theorem (2021), §1.1, p. 2（基本群胚）

> 说明见 `notes/def.groupoid.md`

引用：`def.groupoid`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
