# 阶乘　`def.factorial`
非负整数的阶乘
layer 3 · 定义 · 实数的运算与不等式 · 数学分析+抽象代数
[在星图里打开](../#n=def.factorial)　·　[节点索引](../index.md)

设 $n\in\mathbb N$。阶乘定义为

$$n!:=1\cdot2\cdots n,\qquad 0!:=1.$$

等价地，从 $0!=1$ 开始递推 $(n+1)!=(n+1)n!$。

## 为什么成立（入边，证明在 proofs/）
- [`def.omega`](../nodes/def.omega.md) 自然数与归纳集：用到了定义 自然数与归纳集　[proofs/dep.omega-for-factorial.md](../proofs/dep.omega-for-factorial.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 2 页](./def.factorial.2.md)

refs: OpenStax, Intermediate Algebra 2e, §12.1 Sequences, Factorial Notation, https://openstax.org/books/intermediate-algebra-2e/pages/12-1-sequences

## 说明
零的阶乘取一是空乘积约定。它用于定义二项式系数，也用于幂级数的系数。

引用：`def.factorial`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
