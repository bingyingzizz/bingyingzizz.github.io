# 幂集公理　`ax.power`
幂集公理
layer 1 · 公理 · ZFC 公理系统 · 集合论
[在星图里打开](../#n=ax.power)　·　[节点索引](../index.md)

一个集合的所有子集构成一个集合：

$$\forall A \exists P \forall x [ x \in P \leftrightarrow  x \subseteq A ]$$

由外延公理，这样的 $P$ 唯一，记作 $\mathcal{P}(A)$。

## 为什么成立（入边，证明在 proofs/）
- [`def.subset`](../nodes/def.subset.md) 子集：用到了定义 子集　[proofs/def-link.power-subset.md](../proofs/def-link.power-subset.md)

## 它能推出什么 / 谁在用它
- ⇒ [`prop.power-set-existence`](../nodes/prop.power-set-existence.md) 幂集的存在与唯一性
- ⇒ [`prop.dependent-choice-implies-countable-choice`](../nodes/prop.dependent-choice-implies-countable-choice.md) 依赖选择推出可数选择

- …另有出边，续页见 [第 2 页](./ax.power.2.md)

refs: Andrew Marks, Set Theory (Updated January 31, 2026), §2, p.11, Powerset

> 说明见 `notes/ax.power.md`

引用：`ax.power`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
