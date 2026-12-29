# 秩　`def.rank`
秩 $\operatorname{rank} T$
layer 12 · 定义 · 线性映射与秩 · 抽象代数
[在星图里打开](../#n=def.rank)　·　[节点索引](../index.md)

相关性质与结果 · [秩与单满射判据](./cor.linear-full-rank.md)

设 $T : V \to W$ 线性。$T$ 的**秩**定义为像的维数：

$$\operatorname{rank} T := \dim \operatorname{im} T$$

对域 $K$ 和 $m,n\ge1$，矩阵 $A \in M_{m \times n}(K)$ 的秩定义为它作为 $K^{n} \to K^{m}$ 的线性映射（$x \mapsto Ax$）的秩。

## 它能推出什么 / 谁在用它
- 被 [`cor.linear-full-rank`](../nodes/cor.linear-full-rank.md) 秩与单满射判据 用

- …另有出边，续页见 [第 4 页](./def.rank.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.rank.2.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 3.58, 3.78 (matrix rank)；Hoffman–Kunze, Linear Algebra, Ch. 3

## 说明
矩阵相抵时秩如何变化，见 `prop.matrix-equivalence-rank`。方阵的满秩条件见 `prop.matrix-invertibility`。

引用：`def.rank`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
