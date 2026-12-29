# 无环 ⟺ Čech 上同调为零　`prop.acyclic-iff-cech`
$M$ 无环 $\iff \check{H}^{n}(M) = 0$（$n \ne 0$）
layer 36 · 命题 · 层上同调 · 同调代数
[在星图里打开](../#n=prop.acyclic-iff-cech)　·　[节点索引](../index.md)

所属主题 · [无环层](./def.acyclic-sheaf.md)

设 $\mathcal{C}$ 是有纤维积的小景，$M$ 是阿贝尔层。则

$$\bigl(\forall U,\ \forall n \ne 0:\ H^{n}(U, M) = 0\bigr) \iff \bigl(\forall U,\ \forall n \ne 0:\ \check{H}^{n}(U, M) = 0\bigr),$$

即 $M$ **无环**当且仅当它的高次 Čech 上同调处处为零。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.acyclic-iff-cech.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.acyclic-iff-cech.4.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025), Proposition 7.3.10, p. 140

## 说明
Čech 上同调检测的是**所有对象上所有正次数同时消失**这一条件。这里不要求每个次数的 Čech 上同调都与层上同调同构。

引用：`prop.acyclic-iff-cech`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
