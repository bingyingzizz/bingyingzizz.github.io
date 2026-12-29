# Grothendieck 宇宙　`def.universe`
Grothendieck 宇宙
layer 2 · 定义 · 范畴与图 · 范畴论
[在星图里打开](../#n=def.universe)　·　[节点索引](../index.md)

相关性质与结果 · [小集合的封闭性](./prop.universe-closure.md)

一个集合 $U$ 叫**宇宙**，如果它对集合论的基本构造封闭：

1. （传递）$x \in u \in U \implies x \in U$；
2. $x, y \in U \implies \{ x, y \} \in U$；
3. $x \in U \implies \mathcal{P}(x) \in U$；
4. 对任意 $p \in U$ 与任意 $f : p \to U$，有 $\bigcup_{t \in p} f(t) \in U$。

本文称属于 $U$ 的集合为 $U$-小集合。使用自然数作小指标时，另要求 $\mathbb N\in U$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.universe.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.universe.3.md)

refs: N. Bourbaki, Univers, SGA 4, tome 1, Exposé I, appendice, §1, Définition 1 (U.I–U.IV).

## 说明
子集、笛卡尔积、函数集与自然数集何时仍小，见 `prop.universe-closure`。集合范畴的大小随宇宙的选取而变，见 `prop.small-sets-category-size`。

引用：`def.universe`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
