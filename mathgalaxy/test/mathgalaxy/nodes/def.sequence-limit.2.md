# 数列极限　`def.sequence-limit`　·　续页（第 2 页）
[在星图里打开](../#n=def.sequence-limit)　·　第 1 页 [nodes/def.sequence-limit.md](./def.sequence-limit.md)

## 陈述（续）
设 $x\in\mathbb R$。数列 $\{x_n\} \subseteq \mathbb{R}$ **收敛到** $x$（记 $x_n \to x$ 或 $\lim_{n \to \infty} x_n = x$），当且仅当

$$\forall \varepsilon > 0, \exists N, \forall n \ge N : |x_n - x| < \varepsilon$$

即：不管给出多小的 $\varepsilon$，从第 $N$ 项起，所有项都落在 $x$ 的 $\varepsilon$ 邻域里。

不收敛的数列叫**发散**。若对每个 $M\in\mathbb R$ 都存在 $N$，使 $n\ge N$ 时 $x_n>M$，则称数列**趋于** $+\infty$，记 $x_n\to+\infty$。把 $x_n>M$ 换成 $x_n<M$，就得到 $x_n\to-\infty$ 的定义。趋于 $+\infty$ 或 $-\infty$ 的数列仍是发散数列。

> 续见 [nodes/def.sequence-limit.3.md](./def.sequence-limit.3.md)
