# 自然数集存在　`thm.omega`
自然数集 $\omega$ 存在
layer 4 · 定理 · 数系的构造 · 集合论
[在星图里打开](../#n=thm.omega)　·　[节点索引](../index.md)

所属主题 · [自然数与归纳集](./def.omega.md)

按 `def.omega` 定义的全体自然数组成唯一的**最小归纳集** $\omega$：它含有 $\emptyset$，对 $x \mapsto x \cup \{x\}$ 封闭，且含于一切归纳集之中：

$$\omega = \{ \emptyset, \{\emptyset\}, \{\emptyset, \{\emptyset\}\}, \{\emptyset, \{\emptyset\}, \{\emptyset, \{\emptyset\}\}\}, \ldots  \}$$

对任意集合 $x$，$x\in\omega$ 当且仅当 $x$ 属于每个归纳集。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.omega.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./thm.omega.3.md)

refs: A. Marks, Set Theory (2026-01-31), Definition 4.20 and Lemma 4.21

## 说明
从 `ax.inf` 提供的归纳集中用 `ax.sep` 分离，无须先构造它的幂集。最小性保证 `thm.induction` 中的归纳原理。

引用：`thm.omega`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
