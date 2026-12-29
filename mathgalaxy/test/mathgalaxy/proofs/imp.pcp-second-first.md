# 从至多可数基中取局部基
`imp.pcp-second-first` · 推出 · strong 边 · 根 `../`

`def.second-countable` 第二可数空间 → `def.first-countable` 第一可数空间

设 $\mathcal{B}$ 是 $X$ 的至多可数基，取 $x \in X$，令 $\mathcal{B}_{x} := \{\, B \in \mathcal{B} : x \in B \,\}$。它是基的子族，故至多可数，成员都是开集。
任给含 $x$ 的开集 $U$。因为 $U$ 是基元之并，故存在基元 $B$ 使 $x \in B \subseteq U$，于是 $B \in \mathcal{B}_{x}$。

所以 $\mathcal{B}_{x}$ 非空，且给出 $x$ 处的局部基。把它的成员排成一列，有限时允许重复，便知 $X$ 第一可数。

反向不成立。不可数离散空间第一可数（每点取单点邻域即可），但每个单点开集都必须是基元，故没有至多可数基。

> 第二可数空间的至多可数基中，所有包含给定点的基元组成该点的可数局部基。
