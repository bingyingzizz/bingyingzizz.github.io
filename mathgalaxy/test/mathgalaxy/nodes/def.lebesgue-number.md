# Lebesgue 数　`def.lebesgue-number`
开覆盖的 Lebesgue 数
layer 20 · 定义 · 度量空间 · 拓扑学
[在星图里打开](../#n=def.lebesgue-number)　·　[节点索引](../index.md)

设 $(X,d)$ 是度量空间，$\mathcal U$ 是它的开覆盖。若 $\lambda>0$ 满足
$$\forall\,\emptyset\ne A\subseteq X,\quad
\operatorname{diam}A<\lambda\ \Longrightarrow\ \exists\,U\in\mathcal U,\quad A\subseteq U,$$
则称 $\lambda$ 为 $\mathcal U$ 的**Lebesgue 数**。这里 $\operatorname{diam}A=\sup_{x,y\in A}d(x,y)$。

## 它能推出什么 / 谁在用它
- 被 [`lem.lebesgue-number`](../nodes/lem.lebesgue-number.md) Lebesgue 数引理 用

- …另有出边，续页见 [第 3 页](./def.lebesgue-number.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.lebesgue-number.2.md)

refs: J. Pascaleff, Math 535, Lecture 11, Compactness in metric spaces, Lemma (Lebesgue), p. 1；R. Sharifi, Point-Set Topology, Definitions 3.3.6 and 3.3.7, p. 47（取上确界的约定）

> 说明见 `notes/def.lebesgue-number.md`

引用：`def.lebesgue-number`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
