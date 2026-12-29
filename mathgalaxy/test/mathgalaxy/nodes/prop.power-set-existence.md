# 幂集的存在与唯一性　`prop.power-set-existence`
幂集的存在与唯一性
layer 4 · 命题 · 集合的构造 · 集合论
[在星图里打开](../#n=prop.power-set-existence)　·　[节点索引](../index.md)

所属主题 · [幂集 𝒫(X)](./def.power-set.md)

对每个集合 $X$，存在唯一集合 $P$ 满足 $\forall A\,(A\in P\iff A\subseteq X)$，即 $X$ 的幂集存在且唯一。它总含有 $\emptyset$ 和 $X$ 这两个元素，所以不是空集。当 $X=\emptyset$ 时，$P=\{\emptyset\}$。

## 它能推出什么 / 谁在用它
- ⇒ [`thm.arbitrary-product`](../nodes/thm.arbitrary-product.md) 任意族笛卡尔积存在
- ⇒ [`thm.product`](../nodes/thm.product.md) 笛卡尔积存在

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.power-set-existence.2.md)

refs: A. Marks, Set Theory (2026-01-31), §2, pp. 10–11, Extensionality and Powerset（空集与全集为元素、空集的幂集为自证）

引用：`prop.power-set-existence`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
