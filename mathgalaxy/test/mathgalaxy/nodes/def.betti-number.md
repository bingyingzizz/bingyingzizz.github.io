# Betti 数　`def.betti-number`
Betti 数与整同调的秩
layer 25 · 定义 · 同调群 · 拓扑学
[在星图里打开](../#n=def.betti-number)　·　[节点索引](../index.md)

设 $p\ge0$。拓扑空间 $X$ 的第 $p$ 个 **Betti 数**是普通整系数奇异同调群的秩
$$\beta_p(X)=\operatorname{rank}H_p(X;\mathbb Z).$$
对单纯复形 $K$，单纯 Betti 数 $\beta_p(K)$ 同样取整系数单纯同调群的秩。这里的秩是把群有理化后所得向量空间的维数，允许为无限基数。

## 它能推出什么 / 谁在用它
- 被 [`thm.compact-de-rham-betti`](../nodes/thm.compact-de-rham-betti.md) 紧光滑流形的 Betti 数 用

- …另有出边，续页见 [第 4 页](./def.betti-number.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.betti-number.2.md)

refs: A. Hatcher, Algebraic Topology, §2.1, p. 130（有限生成情形的 Betti 数）及 §2.2, Theorem 2.44, pp. 146–147（有限 CW 复形的秩公式）。一般情形按整同调群的秩定义。

> 说明见 `notes/def.betti-number.md`

引用：`def.betti-number`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
