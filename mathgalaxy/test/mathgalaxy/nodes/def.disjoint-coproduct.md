# 不交余积　`def.disjoint-coproduct`
余积含入单且两两交为始对象
layer 14 · 定义 · 层与拓扑 · 范畴论
[在星图里打开](../#n=def.disjoint-coproduct)　·　[节点索引](../index.md)

设范畴有纤维积和始对象。余积 $X=\coprod_{i\in I}X_i$ 称为**不交余积**，若 (1) 每个含入 $X_i\to X$ 是单态射；(2) 当 $i\ne j$ 时，纤维积 $X_i\times_X X_j$ 是始对象。

## 为什么成立（入边，证明在 proofs/）
- [`def.product`](../nodes/def.product.md) 积 / 余积：用到了定义 积 / 余积　[proofs/dep.s59-product-universal-colimit.md](../proofs/dep.s59-product-universal-colimit.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.disjoint-coproduct.3.md)

refs: B. Le Stum, An introduction to condensed mathematics (10 March 2025), Definition 3.2.11, p. 68.

- …另有入边，续页见 [第 2 页](./def.disjoint-coproduct.2.md)

## 说明
不交性与万有性是不同条件；后者见 `def.universal-colimit`。

引用：`def.disjoint-coproduct`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
