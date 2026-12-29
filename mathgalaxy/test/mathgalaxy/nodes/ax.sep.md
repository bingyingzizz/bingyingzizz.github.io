# 分离公理模式　`ax.sep`
分离公理模式
layer 2 · 公理 · ZFC 公理系统 · 集合论
[在星图里打开](../#n=ax.sep)　·　[节点索引](../index.md)

对集合论语言的每个公式 $\varphi (x, p)$（其中 $p$ 表示任意有限个参数，$A,B$ 取不出现于公式中的新变元），下面是一条公理：

$$\forall p \forall A \exists B \forall x [ x \in B \leftrightarrow  ( x \in A \wedge  \varphi(x, p) ) ]$$

这样的 $B$ 是 $A$ 的子集。由外延公理，它是唯一的，记作 $B = \{ x \in A : \varphi (x, p) \}$。这组公理也称「子集公理」。

## 为什么成立（入边，证明在 proofs/）
- [`ax.repl`](../nodes/ax.repl.md) 替换公理模式：取部分恒等关系 $x=y\wedge\varphi(x,p)$ 的像　[proofs/imp.repl-to-sep.md](../proofs/imp.repl-to-sep.md)

- …另有入边，续页见 [第 2 页](./ax.sep.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./ax.sep.3.md)

refs: Andrew Marks, Set Theory (Updated January 31, 2026), §2, pp.11–12, Separation（自由变元限制在本图明说）

> 说明见 `notes/ax.sep.md`

引用：`ax.sep`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
