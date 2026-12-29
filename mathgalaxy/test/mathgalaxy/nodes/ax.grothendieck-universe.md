# Grothendieck 宇宙公理　`ax.grothendieck-universe`
Grothendieck 宇宙公理
layer 3 · 公理 · 范畴与图 · 范畴论+集合论
[在星图里打开](../#n=ax.grothendieck-universe)　·　[节点索引](../index.md)

**每个集合都装得进某个宇宙。** 将这项额外假设写成

$$\forall x \, \exists U \left[ U \in \mathrm{Univ} \wedge  x \in U \right]$$

这里 $U \in \mathrm{Univ}$ 表示 $U$ 满足 `def.universe` 中的四条条件。

## 为什么成立（入边，证明在 proofs/）
- [`def.universe`](../nodes/def.universe.md) Grothendieck 宇宙：用到了定义 Grothendieck 宇宙　[proofs/def-link.gu-universe.md](../proofs/def-link.gu-universe.md)

refs: SGA 4, tome 1, Exposé I, §0, axiome (UA).

## 说明
如果只需以自然数集为小指标，可以直接假设选定的宇宙含有 $\omega$。本公理允许对每个集合另选宇宙，特别是对已选定的 $U$ 再取满足 $U\in V$ 的宇宙 $V$。这一做法如何改变范畴的大小，见 `prop.small-sets-category-size`。

引用：`ax.grothendieck-universe`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
