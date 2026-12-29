# 二元并存在　`thm.binunion`
二元并 $a \cup b$ 存在且唯一
layer 3 · 定理 · 集合的构造 · 集合论
[在星图里打开](../#n=thm.binunion)　·　[节点索引](../index.md)

所属主题 · [并集与交集](./def.union-inter.md)

任给两个集合，它们的并仍是集合：

$$\forall a \forall b \exists A \forall x [ x \in A \leftrightarrow  ( x \in a \vee  x \in b ) ]$$

由外延公理，这样的 $A$ 唯一，记作 $a \cup b$。它以 $a$ 和 $b$ 为子集，并且包含于每个同时以 $a,b$ 为子集的集合。

## 它能推出什么 / 谁在用它
- ⇒ [`thm.product`](../nodes/thm.product.md) 笛卡尔积存在

- …另有出边，续页见 [第 3 页](./thm.binunion.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.binunion.2.md)

refs: A. Marks, Set Theory (2026-01-31), §2, p. 11, Union（并集公理；二元并的唯一性与最小性为自证）

## 说明
这是集合族 $\{a,b\}$ 的并。一般集合族的并由 `ax.union` 直接给出，不必先有二元并。

引用：`thm.binunion`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
