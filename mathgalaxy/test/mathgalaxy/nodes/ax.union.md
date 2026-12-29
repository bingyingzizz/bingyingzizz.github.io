# 并集公理　`ax.union`
并集公理
layer 2 · 公理 · ZFC 公理系统 · 集合论
[在星图里打开](../#n=ax.union)　·　[节点索引](../index.md)

一个集合族的所有成员的元素，仍然构成一个集合：

$$\forall F \exists A \forall x [ x \in A \leftrightarrow  \exists Y ( Y \in F \wedge  x \in Y ) ]$$

由外延公理，这样的 $A$ 唯一，记作 $\bigcup F$。配合配对公理可得二元并 $a \cup b = \bigcup \{ a, b \}$。

## 为什么成立（入边，证明在 proofs/）
- [`def.union-inter`](../nodes/def.union-inter.md) 并集与交集：用到了定义 并集与交集　[proofs/dep.union-inter-ax-union.md](../proofs/dep.union-inter-ax-union.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 2 页](./ax.union.2.md)

refs: Andrew Marks, Set Theory (Updated January 31, 2026), §2, p.11, Union

## 说明
例如 $\bigcup\{\{a\}\}=\{a\}$。空族没有成员，所以它的并是空集。二元并的存在性见 `thm.binunion`。

引用：`ax.union`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
