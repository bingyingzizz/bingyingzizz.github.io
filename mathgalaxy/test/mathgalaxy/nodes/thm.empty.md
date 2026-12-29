# 空集存在　`thm.empty`
空集存在且唯一
layer 3 · 定理 · 集合的构造 · 集合论
[在星图里打开](../#n=thm.empty)　·　[节点索引](../index.md)

所属主题 · [空集 ∅](./def.empty.md)

存在一个不含任何元素的集合：

$$\exists B \forall x ( x \notin B )$$

由外延公理，这样的 $B$ 唯一，记作 $\emptyset$。

## 为什么成立（入边，证明在 proofs/）
- [`ax.sep`](../nodes/ax.sep.md) 分离公理模式 + [`ax.ext`](../nodes/ax.ext.md) 外延公理：分离给出空集，外延保证唯一性　[proofs/imp.sep-to-empty.md](../proofs/imp.sep-to-empty.md)
- [`def.empty`](../nodes/def.empty.md) 空集 ∅：用到了定义 空集 ∅　[proofs/dep.ext-empty.md](../proofs/dep.ext-empty.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 2 页](./thm.empty.2.md)

refs: A. Marks, Set Theory (2026-01-31), §2, pp. 10–11（外延与分离；原书第 11 页把空集存在另列为公理，由分离推出空集为自证）

> 说明见 `notes/thm.empty.md`

引用：`thm.empty`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
