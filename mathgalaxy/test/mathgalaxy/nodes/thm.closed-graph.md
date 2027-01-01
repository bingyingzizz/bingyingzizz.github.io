# 闭图像定理　`thm.closed-graph`
闭图像定理：图像闭的线性映射连续
layer 29 · 定理 · Baire 纲与三大定理 · 泛函分析
[在星图里打开](../#n=thm.closed-graph)　·　[节点索引](../index.md)

一般结论 · [F 空间闭图像定理](./thm.closed-graph-f-space.md)

设 $E, F$ 是同一标量域上的 Banach 空间，$u : E \to F$ 是线性映射。若 $u$ 的图像
$$G(u) := \{(x, u(x)) : x \in E\}$$
在乘积空间 $E \times F$ 中是**闭集**，则 $u$ 有界（从而连续）。
在乘积拓扑下，图像闭等价于以下序列判据。若 $x_n\to x$ 且 $u(x_n)\to y$，则 $y=u(x)$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.closed-graph.2.md)

refs: W. Rudin, Functional Analysis, 2nd ed., Theorem 2.15 and Remark, pp. 50–51（一般 F 空间，第二投影定义在整个乘积空间上）；M. Drake, MIT 18.102, Introduction to Functional Analysis, notes by S. Das (2024), §14.2, Remark 14.6 and Theorem 14.7, pp. 72–73（Banach 空间的和范数，两投影均限制到图像）

> 说明见 `notes/thm.closed-graph.md`

引用：`thm.closed-graph`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
