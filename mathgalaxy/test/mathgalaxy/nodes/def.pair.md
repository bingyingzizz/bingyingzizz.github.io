# 有序对　`def.pair`
有序对
layer 0 · 定义 · 集合的构造 · 集合论
[在星图里打开](../#n=def.pair)　·　[节点索引](../index.md)

相关性质与结果 · [有序对相等判据](./prop.ordered-pair-equality.md)

按 Kuratowski 的定义，**有序对**是集合
$$(a,b):=\{\{a\},\{a,b\}\}.$$

当 $n\ge3$ 时，递归定义 **$n$ 元组**
$$(a_1,\ldots,a_n):=((a_1,\ldots,a_{n-1}),a_n).$$

## 它能推出什么 / 谁在用它
- 被 [`thm.product`](../nodes/thm.product.md) 笛卡尔积存在 用
- 被 [`prop.ordered-pair-equality`](../nodes/prop.ordered-pair-equality.md) 有序对相等判据 用

refs: I. Ben-Yaacov, MATH 770: Foundations of Mathematics (2005), Definition 5.1.2, p. 85（有序对；多元组的递归写法为此处补充）

- …另有出边，续页见 [第 2 页](./def.pair.2.md)

## 说明
有序对的存在性及分量的唯一性见 `prop.ordered-pair-equality`。分量的次序有意义，例如 $(0,1)\ne(1,0)$，而 $\{0,1\}=\{1,0\}$。

用集合表示有序对后，就能在集合论中定义笛卡尔积、关系和映射。

引用：`def.pair`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
