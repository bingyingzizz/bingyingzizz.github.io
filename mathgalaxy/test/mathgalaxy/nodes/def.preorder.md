# 预序　`def.preorder`
预序
layer 3 · 定义 · 序结构 · 序理论
[在星图里打开](../#n=def.preorder)　·　[节点索引](../index.md)

特例 · [偏序集](./def.poset.md)
进一步的特例 · [良序集](./def.wellorder.md) · [全序集](./def.total-order.md)
相关性质与结果 · [预序集就是「Hom 至多一元」的小范畴](./prop.preorder-as-category.md)

集合 $A$ 上的二元关系 $\preceq$ 若满足 $a\preceq a$，且 $a\preceq b,\ b\preceq c$ 蕴含 $a\preceq c$，就称为**预序**。允许不同的元素彼此都在对方之前。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.preorder.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.preorder.3.md)

refs: T. Leinster, Basic Category Theory, Example 1.1.8(e)

## 说明
再要求反对称性就得到偏序，见 `def.poset`。例如，整数上的整除关系是预序。由于 $2$ 与 $-2$ 互相整除却不相等，它不是偏序。

引用：`def.preorder`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
