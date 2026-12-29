# 配对公理　`ax.pair`
配对公理
layer 0 · 公理 · ZFC 公理系统 · 集合论
[在星图里打开](../#n=ax.pair)　·　[节点索引](../index.md)

任给两个集合，存在恰以它们为元素的集合：

$$\forall a \forall b \exists A \forall x [ x \in A \leftrightarrow  ( x = a \vee  x = b ) ]$$

由外延公理 $A$ 唯一，记作 $\{a,b\}$（无序对）。取 $a = b$ 即得单点集 $\{a\}$。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.ordered-pair-equality`](../nodes/prop.ordered-pair-equality.md) 有序对相等判据
- ⇒ [`thm.noself`](../nodes/thm.noself.md) 无自属集合
- ⇒ [`thm.binunion`](../nodes/thm.binunion.md) 二元并存在
- ⇒ [`thm.cantor`](../nodes/thm.cantor.md) Cantor 定理
- ⇒ [`prop.ordinal-successor-limit`](../nodes/prop.ordinal-successor-limit.md) 序数的后继、上确界与分类

refs: Andrew Marks, Set Theory (Updated January 31, 2026), §2, p.10, Pairing

## 说明
先构造单点集和无序对，再将它们配对构造 `def.pair`。有序对的分量可由 `prop.ordered-pair-equality` 唯一恢复。

引用：`ax.pair`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
