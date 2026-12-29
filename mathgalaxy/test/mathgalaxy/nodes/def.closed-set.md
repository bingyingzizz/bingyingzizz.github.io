# 闭集与闭包　`def.closed-set`
闭集 / 闭包 / 稠密
layer 3 · 定义 · 拓扑空间的基本语汇 · 拓扑学
[在星图里打开](../#n=def.closed-set)　·　[节点索引](../index.md)

相关性质与结果 · [闭集运算与闭包的邻域判据](./prop.closed-closure-laws.md)

设 $(X, \mathcal{T})$ 是拓扑空间。

- $F \subseteq X$ 是**闭集**：$X \setminus F$ 是开集；
- $A \subseteq X$ 的**闭包** $\overline{A}$：一切包含 $A$ 的闭集之交（最小的那个闭集）；
- $A$ **稠密**：$\overline{A} = X$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.closed-set.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.closed-set.3.md)

refs: Engelking, General Topology, Ch. 1 §1.1；Munkres, Topology, Ch. 2

## 说明
开与闭可以同时成立，例如空集和全空间。实数轴中的 $[0,1)$ 则既不开也不闭。邻域的定义见 `def.neighborhood-basis`，闭包的邻域判据见 `prop.closed-closure-laws`，第一可数空间中的序列判据见 `prop.first-countable-closure`。

引用：`def.closed-set`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
