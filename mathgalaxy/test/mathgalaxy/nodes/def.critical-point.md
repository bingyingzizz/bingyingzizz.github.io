# 正则点与临界点　`def.critical-point`
欧氏可微映射的正则点与临界点
layer 27 · 定义 · 多元微分 · 数学分析
[在星图里打开](../#n=def.critical-point)　·　[节点索引](../index.md)

特例 · [非退化临界点](./def.nondegenerate-critical-point.md)

设 $U\subseteq\mathbb R^n$ 开，$f:U\to\mathbb R^m$ 可微，$n,m\ge1$。若点 $a\in U$ 处的全微分 $Df(a):\mathbb R^n\to\mathbb R^m$ 为满射，称 $a$ 为**正则点**；否则为**临界点**。等价地，临界点满足
$$\operatorname{rank}Df(a)<m.$$
对实值函数，这个条件就是 $Df(a)=0$，亦即 $\nabla f(a)=0$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.critical-point.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.critical-point.3.md)

refs: J. M. Lee, Introduction to Smooth Manifolds, 2nd ed., Ch. 5, pp. 105–106（光滑流形版本；欧氏定义只需可微）

> 说明见 `notes/def.critical-point.md`

引用：`def.critical-point`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
