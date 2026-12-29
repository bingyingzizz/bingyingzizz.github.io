# 群的整数幂　`def.group-power`
群的整数幂 $x^{n}$（$n \in \mathbb{Z}$）
layer 16 · 定义 · 代数结构 · 抽象代数
[在星图里打开](../#n=def.group-power)　·　[节点索引](../index.md)

设 $G$ 是群，$x \in G$，$e$ 是单位元。**整数幂** $x^{n}$（$n \in \mathbb{Z}$）由

$$x^{0} := e, \qquad x^{n+1} := x^{n} x \ (n \ge 0), \qquad x^{-n} := (x^{-1})^{n} \ (n \ge 1)$$

定义。

## 为什么成立（入边，证明在 proofs/）
- [`def.int`](../nodes/def.int.md) 整数 ℤ：用到了定义 整数 ℤ　[proofs/dep.g10-def-group-power-int.md](../proofs/dep.g10-def-group-power-int.md)
- [`def.group`](../nodes/def.group.md) 群：用到了定义 群　[proofs/dep.grouppower-group.md](../proofs/dep.grouppower-group.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.group-power.3.md)

refs: Lang, Algebra, Ch. I §2；Hungerford, Algebra, Ch. I §4

- …另有入边，续页见 [第 2 页](./def.group-power.2.md)

## 说明
同一元素的整数幂满足的运算律见 `prop.group-basic`。含幺环中的负指数要求底数可逆。

引用：`def.group-power`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
