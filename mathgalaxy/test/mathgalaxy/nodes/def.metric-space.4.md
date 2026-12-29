# 距离空间　`def.metric-space`　·　续页（第 4 页）
[在星图里打开](../#n=def.metric-space)　·　第 1 页 [nodes/def.metric-space.md](./def.metric-space.md)　·　上一页 [nodes/def.metric-space.3.md](./def.metric-space.3.md)

## English abstract · **draft** · machine-drafted, pending author review; Chinese is authoritative（续）
A **metric space** is a pair $(X,d)$, where $X$ is a set and $d : X \times X \to [0, +\infty )$ is a **metric** on $X$ satisfying

- **Nondegeneracy:** $d(x, y) = 0 \iff x = y$
- **Symmetry:** $d(x, y) = d(y, x)$
- **Triangle inequality:** $d(x, z) \le d(x, y) + d(y, z)$

For a radius $r>0$, the metric $d$ defines the **open ball** $B(x, r) = \{ y \in X : d(x, y) < r \}$, and we declare $U \subseteq X$ to be open $\iff U$ is a union of open balls (the empty set is the union of zero balls). This equips $X$ with a topology.

> 续见 [nodes/def.metric-space.5.md](./def.metric-space.5.md)
