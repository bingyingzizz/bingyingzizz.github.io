# 距离空间　`def.metric-space`　·　续页（第 3 页）
[在星图里打开](../#n=def.metric-space)　·　第 1 页 [nodes/def.metric-space.md](./def.metric-space.md)　·　上一页 [nodes/def.metric-space.2.md](./def.metric-space.2.md)

## 陈述（续）
**距离空间**是一对 $(X,d)$：$X$ 是集合，$d : X \times X \to [0, +\infty )$ 是 $X$ 上的**距离**，满足

- **非退化**：$d(x, y) = 0 \iff x = y$
- **对称**：$d(x, y) = d(y, x)$
- **三角不等式**：$d(x, z) \le d(x, y) + d(y, z)$

对半径 $r>0$，由 $d$ 定义**开球** $B(x, r) = \{ y \in X : d(x, y) < r \}$，并规定 $U \subseteq X$ 是开集 $\iff U$ 是若干开球之并（空集是零个开球之并）。这样 $X$ 上就有了一个拓扑。

给定 $\varepsilon > 0$，称 $D \subseteq X$ 是一个 **$\varepsilon$-网**，若 $\forall x \in X, \exists y \in D : d(x, y) < \varepsilon$

> 续见 [nodes/def.metric-space.4.md](./def.metric-space.4.md)
