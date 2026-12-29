# 度量 Cauchy 列　`def.metric-cauchy-sequence`
度量空间中的 Cauchy 列
layer 20 · 定义 · 度量空间 · 拓扑学
[在星图里打开](../#n=def.metric-cauchy-sequence)　·　[节点索引](../index.md)

设 $(X,d)$ 是度量空间，$(x_n)_{n\ge1}$ 是 $X$ 中的序列。若

$$\forall\varepsilon>0,\ \exists N\in\mathbb N,\ \forall m,n\ge N:\ d(x_m,x_n)<\varepsilon,$$

则称该序列为 **Cauchy 列**（柯西列）。

## 为什么成立（入边，证明在 proofs/）
- [`def.metric-space`](../nodes/def.metric-space.md) 距离空间：用到了定义 距离空间　[proofs/dep.metric-cauchy-space.md](../proofs/dep.metric-cauchy-space.md)

- …另有入边，续页见 [第 2 页](./def.metric-cauchy-sequence.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.metric-cauchy-sequence.3.md)

refs: J. K. Hunter and B. Nachtergaele, Applied Analysis (World Scientific, 2001), Ch. 1, Definition 1.16, p. 8, https://www.math.ucdavis.edu/~bxn/applied_analysis.pdf

> 说明见 `notes/def.metric-cauchy-sequence.md`

引用：`def.metric-cauchy-sequence`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
