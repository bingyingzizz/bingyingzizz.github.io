# Stiefel–Whitney 类　`def.stiefel-whitney-class`　·　续页（第 2 页）
[在星图里打开](../#n=def.stiefel-whitney-class)　·　第 1 页 [nodes/def.stiefel-whitney-class.md](./def.stiefel-whitney-class.md)

## 陈述（续）
实向量丛的 Stiefel–Whitney 类取模二系数。即使没有选定向，也能用它们描述丛的拓扑性质。

设 $E \to B$ 是秩 $k$ 的实向量丛，底空间 $B$ 为仿紧、局部可缩的 Hausdorff 空间（例如流形）。$E$ 的 **Stiefel–Whitney 类**是一族

$$w_{i}(E) \in H^{i}(B; \mathbb{Z}/2), \qquad i = 0, 1, \ldots, k ,$$

这里采用以下公理刻画，存在唯一性引用 Milnor–Stasheff §§4、7–8。
1. $w_{0} = 1$，$i > k$ 时 $w_{i} = 0$；
2. **自然性**：$w_{i}(f^{*}E) = f^{*}w_{i}(E)$；
3. **Whitney 乘积公式**（$E'$ 为同底实向量丛，$\oplus$ 表示逐纤维直和）：$w(E \oplus E') = w(E) \smile w(E')$，其中 $w = 1 + w_{1} + \cdots$；
4. $\mathbb RP^1$ 上典范实线丛的 $w_1$ 是 $H^1(\mathbb RP^1;\mathbb Z/2)$ 的非零元。

> 续见 [nodes/def.stiefel-whitney-class.3.md](./def.stiefel-whitney-class.3.md)
