# 极大元、极小元与最大元、最小元　`def.extremal-element`
偏序子集中的极值元素
layer 5 · 定义 · 序结构 · 序理论
[在星图里打开](../#n=def.extremal-element)　·　[节点索引](../index.md)

所属主题 · [界与确界](./def.bound.md)

设 $(P,\preceq)$ 是偏序集，$S\subseteq P$，$m\in S$。

- $m$ 是 $S$ 的**极大元**：$\forall x\in S\ (m\preceq x\implies x=m)$。
- $m$ 是 $S$ 的**最大元**：$\forall x\in S\ (x\preceq m)$。
- $m$ 是 $S$ 的**极小元**：$\forall x\in S\ (x\preceq m\implies x=m)$。
- $m$ 是 $S$ 的**最小元**：$\forall x\in S\ (m\preceq x)$。

定义均相对于 $S$ 的限制序；取 $S=P$ 就得到整个偏序集的对应概念。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.extremal-element.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.extremal-element.3.md)

refs: Rudi Weikard, Algebra: Lecture notes for MA 630/631, §§1.4.7–1.4.8, p. 12 (PDF p. 16), https://www.uab.edu/cas/mathematics/images/Documents/Weikard-algebra-notes.pdf#page=16.

> 说明见 `notes/def.extremal-element.md`

引用：`def.extremal-element`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
