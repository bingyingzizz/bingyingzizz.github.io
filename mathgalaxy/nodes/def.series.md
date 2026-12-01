# 级数收敛　`def.series`
级数 $\sum a_n$
layer 22 · 定义 · 实数与极限 · 数学分析
[在星图里打开](../#n=def.series)　·　[节点索引](../index.md)

给定数列 $\{a_n\}$，令**部分和** $s_N := \sum_{n=1}^{N} a_n$。

称级数 $\sum_{n=1}^{\infty} a_n$ **收敛**，当且仅当部分和数列 $\{s_N\}$ 收敛，此时记

$$\sum_{n=1}^{\infty} a_n := \lim_{N \to \infty} s_N$$

**非负项级数**（$a_n \ge 0$）特别干净：部分和递增，于是

$$\sum_{n=1}^{\infty} a_n = \sup_N s_N \in [0, +\infty]$$

一定有意义（可能是 $+\infty$）。

## 为什么成立（入边，证明在 proofs/）
- [`def.sequence-limit`](../nodes/def.sequence-limit.md) 数列极限：用到了定义 数列极限　[proofs/dep.real-series.md](../proofs/dep.real-series.md)

- …另有入边，续页见 [nodes/def.series.2.md](./def.series.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [nodes/def.series.3.md](./def.series.3.md)

refs: Rudin, Principles of Mathematical Analysis, Ch. 3

> 说明见 `notes/def.series.md`

引用：`def.series`（内容 v0.9.5）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
