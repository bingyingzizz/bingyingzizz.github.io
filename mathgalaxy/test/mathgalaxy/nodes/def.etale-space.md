# 局部同胚空间　`def.etale-space`
局部同胚空间（espace étalé）
layer 7 · 定义 · 层上同调 · 同调代数+拓扑学
[在星图里打开](../#n=def.etale-space)　·　[节点索引](../index.md)

设 $X$ 是拓扑空间。连续映射 $p:E\to X$ 称为**局部同胚**，若每个 $e\in E$ 都有开邻域 $V$，使 $p(V)$ 在 $X$ 中开，且 $p|_V:V\to p(V)$ 是同胚。此时称 $(E,p)$ 为 $X$ 上的**局部同胚空间**。

从 $(E,p)$ 到 $(E',p')$ 的态射是满足 $p'\circ f=p$ 的连续映射 $f:E\to E'$。这些对象与态射组成范畴 $\mathbf{Et}(X)$。对开集 $U\subseteq X$，$p$ 在 $U$ 上的**截面**是满足 $p(s(x))=x$（$x\in U$）的连续映射 $s:U\to E$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.etale-space.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.etale-space.3.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025), §1.1.3, Example 4, p. 14

> 说明见 `notes/def.etale-space.md`

引用：`def.etale-space`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
