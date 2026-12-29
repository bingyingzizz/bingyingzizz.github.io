# 谱定理（复正规）　`cor.spectral-normal`　·　续页（第 2 页）
[在星图里打开](../#n=cor.spectral-normal)　·　第 1 页 [nodes/cor.spectral-normal.md](./cor.spectral-normal.md)

## 陈述（续）
设 $V$ 是有限维**复**内积空间，$T : V \to V$ **正规**（$T^{\ast}T = TT^{\ast}$）。记 $T^{\ast}$ 为伴随算子。则 $V$ 有一组由 $T$ 的特征向量组成的标准正交基。在任意固定的标准正交基下，记 $[T]$ 为算子的矩阵，$U$ 的各列为这些特征向量的坐标，则

$$[T] = U \Lambda\, U^{\dagger}, \qquad U^{\dagger}U = I,\ \Lambda = \operatorname{diag}(\lambda_1, \ldots, \lambda_n)$$

并且：

- $T$ 自伴 $\iff$ 所有特征值**实**；
- $T$ 酉 $\iff$ 所有特征值**模长为 1**；
- $T$ 是正交投影 $\iff$ 特征值全在 $\{0, 1\}$ 中（在「$T$ 正规」这个前提下**不必**再要求 $T$ 自伴：谱落在 $\mathbb{R}$ 里的正规算子自动自伴）。

> 续见 [nodes/cor.spectral-normal.3.md](./cor.spectral-normal.3.md)
