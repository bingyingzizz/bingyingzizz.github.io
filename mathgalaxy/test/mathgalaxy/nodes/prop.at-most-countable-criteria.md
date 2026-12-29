# 至多可数集的判据　`prop.at-most-countable-criteria`
至多可数集的单射判据与数对编号
layer 14 · 命题 · 基数与等势 · 集合论
[在星图里打开](../#n=prop.at-most-countable-criteria)　·　[节点索引](../index.md)

所属主题 · [可数与不可数](./def.countable.md)

以下结论在 ZF 中成立。

1. 一个集合至多可数，当且仅当它能单射进 $\mathbb N$。
2. $\mathbb N\times\mathbb N$ 可数。
3. 设 $I$ 至多可数，并已给定一族单射 $u_i:A_i\to\mathbb N$，其中 $i\in I$。则 $\bigcup_{i\in I}A_i$ 至多可数。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.at-most-countable-criteria.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.at-most-countable-criteria.5.md)

refs: A. Marks, Set Theory (2026-01-31), §1, p. 4, Exercise 1.3（讲义的 countable 对应此处的至多可数）

## 说明
第 3 条的条件是整族单射 $(u_i)_{i\in I}$ 已经给定。若只知道每个 $A_i$ 至多可数，还要先同时为各个 $i$ 选定单射，见 `prop.countable-union`。

引用：`prop.at-most-countable-criteria`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
