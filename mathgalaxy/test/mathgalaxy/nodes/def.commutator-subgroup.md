# 换位子群　`def.commutator-subgroup`
换位子与换位子群（导群）
layer 8 · 定义 · 代数结构 · 抽象代数
[在星图里打开](../#n=def.commutator-subgroup)　·　[节点索引](../index.md)

相关性质与结果 · [交换商与换位子群](./prop.commutator-quotient-criterion.md)

设 $G$ 是群。对 $x, y \in G$，元素
$[x, y] := x y x^{-1} y^{-1}$
叫 $x$ 与 $y$ 的**交换子**。全体交换子的生成子群
$[G, G] := \langle\, [x, y] : x, y \in G \,\rangle \le G$
叫 $G$ 的**换位子群**（也叫**导群**）。

更一般地，对子群 $H,K\le G$，记 $[H,K]=\langle [h,k]:h\in H,\ k\in K\rangle$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.commutator-subgroup.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.commutator-subgroup.3.md)

refs: J. S. Milne, Group Theory, v4.01, Proposition 6.9, p. 92 and Nilpotent groups, pp. 93–94

## 说明
换位子群与交换商的关系见 `prop.commutator-quotient-criterion`。导出列每次对当前子群自身取交换子，下中心列则始终保留整个群作为第一个变量。

引用：`def.commutator-subgroup`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
