# 外延公理　`ax.ext`
外延公理
layer 0 · 公理 · ZFC 公理系统 · 集合论
[在星图里打开](../#n=ax.ext)　·　[节点索引](../index.md)

集合由它的元素唯一决定：

$$\forall A \forall B [ \forall x ( x \in A \leftrightarrow  x \in B ) \to A = B ]$$

反方向（$A = B \to$ 元素完全相同）由等词逻辑自动成立，所以常写成 $\leftrightarrow$。
这条公理保证了「用条件刻画集合」时结果是唯一的，因此 $\{ x \in A : \varphi (x) \}$ 这种写法不会产生歧义。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.power-set-existence`](../nodes/prop.power-set-existence.md) 幂集的存在与唯一性

- …另有出边，续页见 [第 4 页](./ax.ext.4.md)

## English abstract · **draft** · machine-drafted, pending author review; Chinese is authoritative
> English abstract 续见 [第 2 页](./ax.ext.2.md)

refs: Kenneth Kunen, Set Theory: An Introduction to Independence Proofs (North-Holland, 1980), Introduction §7, Axiom 1, p. xv；Andrew Marks, Set Theory (Updated January 31, 2026), §2, p.10（双向表述）

> 说明见 `notes/ax.ext.md`

引用：`ax.ext`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
