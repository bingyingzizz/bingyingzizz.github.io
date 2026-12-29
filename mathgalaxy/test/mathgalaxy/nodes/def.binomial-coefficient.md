# 二项式系数　`def.binomial-coefficient`
二项式系数（组合数）
layer 4 · 定义 · 实数的运算与不等式 · 数学分析+抽象代数
[在星图里打开](../#n=def.binomial-coefficient)　·　[节点索引](../index.md)

相关性质与结果 · [二项式系数的基本性质](./prop.binomial-coefficient-laws.md)

对非负整数 $n,k$ 且 $k\le n$，定义二项式系数

$$\binom nk:=\frac{n!}{k!(n-k)!}.$$

右端先在有理数中计算。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.binomial-coefficient.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.binomial-coefficient.3.md)

refs: OpenStax, Intermediate Algebra 2e, §12.4 Binomial Theorem, Binomial Coefficient, https://openstax.org/books/intermediate-algebra-2e/pages/12-4-binomial-theorem

## 说明
该有理数实际上为自然数，且等于 n 元集合的 k 元子集数；证明见「二项式系数的基本性质」。对非负整数 n,k，若 k>n，常额外约定 $\binom nk=0$，对应没有 k 元子集，此时不使用阶乘商。

引用：`def.binomial-coefficient`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
