# 笛卡尔积存在　`thm.product`
笛卡尔积 $A \times B$ 存在且唯一
layer 5 · 定理 · 集合的构造 · 集合论
[在星图里打开](../#n=thm.product)　·　[节点索引](../index.md)

所属主题 · [笛卡尔积](./def.cartesian-product.md)

任给两个集合 $A,B$，第一分量取自 $A$、第二分量取自 $B$ 的全体有序对构成一个集合：

$$\forall A \forall B \exists C \forall z [ z \in C \leftrightarrow  \exists a \in A, \exists b \in B, z = (a, b) ]$$

由外延公理，这样的 $C$ 唯一，它就是 $A \times B$。并且 $A\times B=\emptyset$ 当且仅当 $A=\emptyset$ 或 $B=\emptyset$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.product.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.product.4.md)

refs: A. Marks, Set Theory (2026-01-31), §2, p. 12（两次幂集与分离；积为空的判据为自证）

## 说明
记号和坐标投影见 `def.cartesian-product`。这里只有两个因子，由 $A,B$ 都非空推出积非空不需要选择公理。任意多个因子的情形见 `thm.arbitrary-product`。

引用：`thm.product`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
