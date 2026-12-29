# 完备　`def.complete`
完备距离空间
layer 21 · 定义 · 度量空间 · 拓扑学
[在星图里打开](../#n=def.complete)　·　[节点索引](../index.md)

相关性质与结果 · [Cauchy 列的子列极限](./prop.cauchy-subsequence-limit.md) · [度量子空间的完备性与闭性](./prop.complete-subspace.md)

设 $(X, d)$ 是距离空间。$X$ 中的序列 $\{x_{n}\}$ 是 **Cauchy 列**，当且仅当

$$\forall\varepsilon > 0, \exists N : m, n \ge N \implies d(x_m, x_n) < \varepsilon$$

称 $X$ **完备**，当且仅当 $X$ 中每个 Cauchy 列都在 $X$ 中收敛：

$$\{x_n\}\ \text{Cauchy} \implies \exists x \in X : x_n \to x$$

## 它能推出什么 / 谁在用它
- 被 [`def.metric-completion`](../nodes/def.metric-completion.md) 度量完备化 用

- …另有出边，续页见 [第 3 页](./def.complete.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.complete.2.md)

refs: Engelking, General Topology, Ch. 4 §4.3；Rudin, Principles of Mathematical Analysis, Ch. 3

> 说明见 `notes/def.complete.md`

引用：`def.complete`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
