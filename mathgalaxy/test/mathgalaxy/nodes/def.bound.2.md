# 界与确界　`def.bound`　·　续页（第 2 页）
[在星图里打开](../#n=def.bound)　·　第 1 页 [nodes/def.bound.md](./def.bound.md)

## 陈述（续）
设 $(P, \preceq )$ 是偏序集，$S \subseteq P$，$u, l, m \in P$。

- **$u$ 是 $S$ 的上界**：$\forall s \in S, s \preceq u$。
- **$l$ 是 $S$ 的下界**：$\forall s \in S, l \preceq s$。
- **$u$ 是 $S$ 的上确界**（记 $\sup S$）：$u$ 是上界，且 $u \preceq$ 每一个上界 —— 即**最小**的上界。
- **$l$ 是 $S$ 的下确界**（记 $\inf S$）：$l$ 是下界，且每一个下界 $\preceq l$ —— 即**最大**的下界。
- **$m$ 是 $P$ 的极大元**：$\forall x \in P ( m \preceq x \to x = m )$，即没有比 $m$ 更大的元素。
- **$m$ 是 $P$ 的最大元**：$\forall x \in P, x \preceq m$，即每个元素都不超过 $m$。

子集 $S$ 的极大元与最大元，是指把 $\preceq$ 限制到 $S$ 后，偏序集 $S$ 的极大元与最大元。

把序关系反向，极大元与最大元的定义分别给出**极小元**与**最小元**。

> 续见 [nodes/def.bound.3.md](./def.bound.3.md)
