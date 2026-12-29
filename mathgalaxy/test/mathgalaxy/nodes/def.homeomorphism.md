# 同胚　`def.homeomorphism`
同胚
layer 6 · 定义 · 拓扑空间的基本语汇 · 拓扑学
[在星图里打开](../#n=def.homeomorphism)　·　[节点索引](../index.md)

一般概念 · [同构](./def.isomorphism.md)
相关性质与结果 · [连续双射的同胚判据](./prop.homeomorphism-criteria.md)

设 $X$、$Y$ 是拓扑空间。$f : X \to Y$ 是**同胚**，当且仅当

- $f$ 是双射；
- $f$ 与 $f^{-1}$ 都连续。

此时记 $X \cong Y$，称两个空间**同胚**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.homeomorphism.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.homeomorphism.3.md)

refs: Engelking, General Topology, Ch. 1 §1.4；Munkres, Topology, Ch. 2

## 说明
连续双射的判别见 `prop.homeomorphism-criteria`。同胚保持紧性与连通性，未必保持给定度量的有界性。例如 $x\mapsto\frac12+\frac{1}{\pi}\arctan x$ 给出 $\mathbb R$ 与 $(0,1)$ 的同胚。

引用：`def.homeomorphism`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
