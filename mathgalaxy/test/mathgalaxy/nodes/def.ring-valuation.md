# 交换环上的赋值　`def.ring-valuation`
交换环上的赋值
layer 8 · 定义 · adic 空间 · 解析空间+抽象代数
[在星图里打开](../#n=def.ring-valuation)　·　[节点索引](../index.md)

设 $A$ 为含幺交换环，$\Gamma$ 为乘法记号的全序阿贝尔群，次序与乘法相容。添一个小于所有群元素且乘任意元素均为零的符号 $0$。**赋值**是映射 $|\cdot|:A\to\Gamma\cup\{0\}$，满足
$$|0|=0,\quad |1|=1,\quad |ab|=|a||b|,\quad |a+b|\le\max(|a|,|b|).$$
两个赋值等价，指它们对 $A$ 中任意 $a,b$ 的比较 $|a|\le|b|$ 完全一致。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.ring-valuation.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.ring-valuation.3.md)

refs: T. Wedhorn, Adic Spaces, arXiv:1910.05934v1, Definition 1.22, p. 7, and Proposition and Definition 1.27, p. 8

## 说明
值域不要求嵌入实数。零环没有赋值。对有理数的 $p$ 进绝对值（`def.p-adic-absolute-value`）是乘法记号下的特例；其加法阶记号与这里的次序方向相反。

引用：`def.ring-valuation`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
