# 内部　`def.interior`
集合的内部与边界
layer 4 · 定义 · 拓扑空间的基本语汇 · 拓扑学
[在星图里打开](../#n=def.interior)　·　[节点索引](../index.md)

相关性质与结果 · [内部与闭包的对偶](./prop.interior-laws.md)

设 $X$ 是拓扑空间，$A\subseteq X$。$A$ 的**内部**（开核）是包含在 $A$ 中的所有开集之并：

$$\mathring A=\bigcup\{U\subseteq A:U\in\mathcal T_X\}.$$

$A$ 的**边界**定义为 $\partial A=\overline A\setminus\mathring A$。

## 为什么成立（入边，证明在 proofs/）
- [`def.closed-set`](../nodes/def.closed-set.md) 闭集与闭包：用到了定义 闭集与闭包　[proofs/dep.int-closed.md](../proofs/dep.int-closed.md)

- …另有入边，续页见 [第 2 页](./def.interior.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.interior.3.md)

refs: R. Sharifi, Point-Set Topology, Definition 1.4.8, p. 16；Munkres, Topology；Engelking, General Topology, Ch. 1 §1.3

> 说明见 `notes/def.interior.md`

引用：`def.interior`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
