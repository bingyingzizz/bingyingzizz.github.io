# 有向预序集　`def.directed-preorder`
有向预序集（有向集）
layer 4 · 定义 · 序结构 · 序理论
[在星图里打开](../#n=def.directed-preorder)　·　[节点索引](../index.md)

特例 · [有向偏序集](./def.directed-poset.md)

设 $(D,\le)$ 是非空预序集。若对任意 $a,b\in D$，都存在 $c\in D$ 使 $a\le c$ 且 $b\le c$，则称 $(D,\le)$ 为**有向预序集**，也简称**有向集**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.directed-preorder.2.md)

refs: The Stacks Project, Definition 4.21.1 (3),(6), Tag 00D3, https://stacks.math.columbia.edu/tag/00D3；I. Khatchatourian, Nets and filters (are better than sequences), MAT327 (2018), Definition 3.1, p. 4, https://www.math.toronto.edu/ivan/mat327/docs/other/nets.pdf（明确非空条件依 Stacks 定义）

## 说明
这里不要求反对称性。空集合被排除，任意有限多个指标可以反复应用两两条件找到共同的后继指标。若次序还是偏序，则为 `def.directed-poset`。

引用：`def.directed-preorder`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
