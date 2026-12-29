# 有向偏序集　`def.directed-poset`
有向偏序集
layer 6 · 定义 · 序结构 · 序理论
[在星图里打开](../#n=def.directed-poset)　·　[节点索引](../index.md)

一般概念 · [有向预序集](./def.directed-preorder.md)

设 $(D,\le)$ 是非空偏序集。若其中任意两个元素都有共同上界，则称 $(D,\le)$ 为**有向偏序集**。等价地，它是其次序满足反对称性的有向预序集。

## 为什么成立（入边，证明在 proofs/）
- [`def.poset`](../nodes/def.poset.md) 偏序集：用到了定义 偏序集　[proofs/dep.directed-poset-uses-poset.md](../proofs/dep.directed-poset-uses-poset.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.directed-poset.3.md)

refs: The Stacks Project, Definition 4.21.1 (3),(6), Tag 00D3, https://stacks.math.columbia.edu/tag/00D3

- …另有入边，续页见 [第 2 页](./def.directed-poset.2.md)

## 说明
有向并不要求任意两元素可以比较；例如有限子集按包含关系排列是有向偏序集，因为并集仍是有限子集。

引用：`def.directed-poset`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
