# 全序集　`def.total-order`
全序集（线性序）
layer 5 · 定义 · 序结构 · 序理论
[在星图里打开](../#n=def.total-order)　·　[节点索引](../index.md)

一般概念 · [偏序集](./def.poset.md)
特例 · [良序集](./def.wellorder.md)

偏序集 $(A,\preceq)$ 若满足任意 $x,y\in A$ 可比，即
$$x\preceq y\lor y\preceq x,$$
则称为**全序集**（线性序集），称 $\preceq$ 为全序。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.total-order.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.total-order.3.md)

refs: A. Marks, Set Theory (2026-01-31), §3, p. 15（严格偏序与线性序的定义；以非严格序表述见原文相等或严格比较的约定）

## 说明
忘掉可比性这一附加要求，剩下的就是偏序。加上非空子集都有最小元这一条件，得到 `def.wellorder`。空集、单点集的偏序自动是全序；整数的通常顺序是全序，却不是良序。

引用：`def.total-order`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
