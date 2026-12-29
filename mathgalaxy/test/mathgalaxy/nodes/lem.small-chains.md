# 小链定理　`lem.small-chains`
小链定理：只用落在覆盖成员内的奇异单形计算同调
layer 29 · 引理 · 同调群 · 拓扑学
[在星图里打开](../#n=lem.small-chains)　·　[节点索引](../index.md)

设 $\mathcal U$ 是 $X$ 的一族子集，各成员的内部覆盖 $X$。像落在 $\mathcal U$ 的某个成员内的奇异单形称为**小单形**，它们生成的链称为**小链**。小链组成子复形 $S_*^{\mathcal U}(X)$，包含
$$S_*^{\mathcal U}(X)\hookrightarrow S_*(X)$$
在每一次的奇异同调上都诱导同构。

特别地，若 $U,V\subseteq X$ 的内部覆盖 $X$，则 $S_*(U)+S_*(V)\hookrightarrow S_*(X)$ 诱导同调同构。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.small-chains.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./lem.small-chains.4.md)

refs: Hatcher, Algebraic Topology, §2.1, Proposition 2.21, pp. 119–124

## 说明
每条奇异链都是有限和，可以为它选取统一的重分次数。不同链所需的次数可以不同。

引用：`lem.small-chains`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
