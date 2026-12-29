# 连通的像与闭包　`prop.connected-image-closure`
连通空间的像连通；连通子集的闭包连通
layer 6 · 命题 · 拓扑空间的基本语汇 · 拓扑学
[在星图里打开](../#n=prop.connected-image-closure)　·　[节点索引](../index.md)

所属主题 · [连通与连通分量](./def.connected.md)

连续映射把连通空间送到连通子集。若 $A$ 连通且 $A\subseteq B\subseteq\overline A$，则 $B$ 连通。特别地，$\overline A$ 连通。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.total-separation`](../nodes/prop.total-separation.md) 全分离与全不连通

- …另有出边，续页见 [第 4 页](./prop.connected-image-closure.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.connected-image-closure.2.md)

refs: Bernard Le Stum, An introduction to condensed mathematics (2025), Exercise 2.13

## 说明
闭包连通不能反推原集连通。例如 $\mathbb R\setminus\{0\}$ 不连通，它在 $\mathbb R$ 中的闭包却是连通的 $\mathbb R$。

引用：`prop.connected-image-closure`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
