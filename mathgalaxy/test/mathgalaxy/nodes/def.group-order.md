# 群的阶与元素的阶　`def.group-order`
群的阶 $|G|$ 与元素的阶 $\operatorname{ord}(x)$
layer 17 · 定义 · 代数结构 · 抽象代数
[在星图里打开](../#n=def.group-order)　·　[节点索引](../index.md)

特例 · [模 n 的阶](./def.order-mod-n.md)

设 $G$ 是群。

- $G$ 的**阶**指它的**基数**，记 $|G|$（$G$ 有限时就是元素个数）；
- $x \in G$ 的**阶**指使 $x^{n} = e$ 成立的**最小正整数** $n$，记 $\operatorname{ord}(x)$；若不存在这样的 $n$，说 $x$ 的阶为**无穷**。

## 为什么成立（入边，证明在 proofs/）
- [`def.cardinal`](../nodes/def.cardinal.md) 基数：用到了定义 基数　[proofs/dep.g10-def-group-order-cardinal.md](../proofs/dep.g10-def-group-order-cardinal.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.group-order.3.md)

refs: Lang, Algebra, Ch. I §4；Hungerford, Algebra, Ch. I §4

- …另有入边，续页见 [第 2 页](./def.group-order.2.md)

## 说明
元素的阶与它所生成的循环子群的大小见 `prop.cyclic-model`。求幂后的阶见 `prop.order-of-power`。

引用：`def.group-order`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
