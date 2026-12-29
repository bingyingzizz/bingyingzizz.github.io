# 单纯对象给出链复形　`prop.simplicial-to-chain`
单纯对象的交替和给出微分
layer 17 · 命题 · 复形与导出三角 · 同调代数
[在星图里打开](../#n=prop.simplicial-to-chain)　·　[节点索引](../index.md)

设 $K_{\bullet}$ 是加法范畴 $\mathcal{C}$ 中的（半）**单纯对象**，记 $K_{n} := K_{\bullet}([n])$，对 $n\ge1$ 记面映射 $d^{n}_{i} : K_{n} \to K_{n-1}$（$i = 0, \ldots, n$）。置 $K_{-1}=0$、$d_0=0$，对 $n\ge1$ 令

$$d_{n} := \sum_{i=0}^{n} (-1)^{i} d^{n}_{i} : K_{n} \longrightarrow K_{n-1}.$$

则 $d_{n-1} \circ d_{n} = 0$，于是 $K_{\bullet}$ 成为一个**链复形**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.simplicial-to-chain.2.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025), Exercise 7.2, p. 120

## 说明
面映射删去一个位置。交错和只用面映射及其恒等式，所以半单纯对象也适用。

引用：`prop.simplicial-to-chain`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
