# 拓扑公理的替代形式　`prop.topology-alternative-axiom`
最后一条公理可换成「放大 + 局部化」
layer 12 · 命题 · 层与拓扑 · 范畴论
[在星图里打开](../#n=prop.topology-alternative-axiom)　·　[节点索引](../index.md)

Grothendieck 拓扑定义里**最后一条公理**可以换成：对一切 $R \subseteq R' \subseteq h_{X}$，

$$R \in J(X) \implies R' \in J(X), \qquad \bigl(R' \in J(X) \ \wedge \ \forall f \in R'(Y),\ f^{-1}(R) \in J(Y)\bigr) \implies R \in J(X).$$

## 为什么成立（入边，证明在 proofs/）
- [`def.grothendieck-topology`](../nodes/def.grothendieck-topology.md) Grothendieck 拓扑：用两筛的交归约到包含情形　[proofs/imp.sieve-nested-transitivity.md](../proofs/imp.sieve-nested-transitivity.md)

refs: Le Stum, An introduction to condensed mathematics, Exercise 3.12

- …另有入边，续页见 [第 2 页](./prop.topology-alternative-axiom.2.md)

## 说明
保留最大筛公理和拉回稳定性。第二条仅要求对相互包含的两个筛检验传递性。

引用：`prop.topology-alternative-axiom`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
