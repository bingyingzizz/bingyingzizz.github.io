# 度量收敛　`def.metric-convergence`
度量空间中的序列收敛
layer 20 · 定义 · 度量空间 · 拓扑学
[在星图里打开](../#n=def.metric-convergence)　·　[节点索引](../index.md)

一般概念 · [极限（滤子/网）](./def.topological-convergence.md)
特例 · [数列极限](./def.sequence-limit.md)
相关性质与结果 · [实数列极限是度量收敛的特例](./prop.sequence-limit-metric-specialization.md)

设 $(X,d)$ 是度量空间，$(x_n)$ 是 $X$ 中的序列，$x\in X$。若

$$\forall\varepsilon>0,\ \exists N,\ \forall n\ge N:\quad d(x_n,x)<\varepsilon,$$

就称 $(x_n)$ **收敛到** $x$，记作 $x_n\to x$，并称 $x$ 为它的**极限**。若存在这样的 $x\in X$，就称 $(x_n)$ 在 $X$ 中**收敛**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.metric-convergence.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.metric-convergence.3.md)

refs: R. Sharifi, Point-Set Topology, Proposition 1.6.20, p. 22；Rudin, Principles of Mathematical Analysis, Ch. 3

> 说明见 `notes/def.metric-convergence.md`

引用：`def.metric-convergence`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
