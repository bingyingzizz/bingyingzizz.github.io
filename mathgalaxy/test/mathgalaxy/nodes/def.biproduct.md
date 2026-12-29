# 双积　`def.biproduct`
双积
layer 14 · 定义 · 图与极限 · 范畴论
[在星图里打开](../#n=def.biproduct)　·　[节点索引](../index.md)

一般概念 · [积 / 余积](./def.product.md)

设范畴 $\mathcal C$ 具有零态射，$(M_i)_{i\in I}$ 是一族对象，其积 $P=\prod_i M_i$ 和余积 $Q=\coprod_i M_i$ 都存在。分别记投影为 $p_j:P\to M_j$、含入为 $\iota_i:M_i\to Q$。由两种泛性质，存在唯一的典范态射 $c:Q\to P$，满足

$$p_jc\iota_i=\begin{cases}1_{M_i},&i=j,\\ 0_{M_i,M_j},&i\ne j.\end{cases}$$

若 $c$ 为同构，就称这族对象具有**双积**，记为 $\bigoplus_{i\in I}M_i$。它同时带有相容的积投影与余积含入：在 $P$ 上取含入 $c\iota_i$，在 $Q$ 上取投影 $p_jc$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.biproduct.2.md)

refs: Bernard Le Stum, An introduction to condensed mathematics (March 10, 2025), §1.3, p. 22 (products, coproducts and the Ab example); Definition 5.1.3 and Exercise 5.1(2), p. 100; Definition 5.1.4, p. 101 (preadditive/additive case)

> 说明见 `notes/def.biproduct.md`

引用：`def.biproduct`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
