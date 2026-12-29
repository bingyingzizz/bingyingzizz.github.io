# 序同构　`def.order-iso`
序同构
layer 5 · 定义 · 序结构 · 序理论
[在星图里打开](../#n=def.order-iso)　·　[节点索引](../index.md)

相关性质与结果 · [全序集上的保序单射](./prop.total-order-embedding.md)

设 $(A,\preceq)$ 与 $(B,\sqsubseteq)$ 是偏序集。双射 $f : A \to B$ 称为**序同构**，当且仅当

$$\forall a, b \in A\; ( a \preceq b \iff f(a) \sqsubseteq f(b) )$$

即 $f$ 与 $f^{-1}$ **都保序**。此时称 $A$ 与 $B$ **序同构**，记 $A \cong B$。

## 它能推出什么 / 谁在用它
- 被 [`thm.wellorder-comparison`](../nodes/thm.wellorder-comparison.md) 良序集的比较 用

- …另有出边，续页见 [第 3 页](./def.order-iso.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.order-iso.2.md)

refs: Jech, Set Theory, Ch. 2, Ordinal Numbers（偏序集同构的概念）；S. Jackson, Introduction to Ordinals (University of North Texas), §1, Definition 1.6（以严格序表述）

> 说明见 `notes/def.order-iso.md`

引用：`def.order-iso`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
