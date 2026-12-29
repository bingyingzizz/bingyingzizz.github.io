# 二项式系数的基本性质　`prop.binomial-coefficient-laws`
Pascal 递推与组合数的计数解释
layer 7 · 命题 · 实数的运算与不等式 · 数学分析+抽象代数
[在星图里打开](../#n=prop.binomial-coefficient-laws)　·　[节点索引](../index.md)

所属主题 · [二项式系数](./def.binomial-coefficient.md)

对整数 $n\ge0$，有 $\binom n0=\binom nn=1$；当 $1\le k<n$ 时有 Pascal 递推

$$\binom nk=\binom{n-1}{k-1}+\binom{n-1}k.$$

因此每个 $\binom nk$（$0\le k\le n$）都是自然数，并且等于任意 n 元集合的 k 元子集个数。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.binomial-coefficient-laws.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.binomial-coefficient-laws.4.md)

refs: O. Levin, Discrete Mathematics: An Open Introduction, 3rd ed., §1.2 Binomial Coefficients, https://discrete.openmathbooks.org/dmoi3/sec_counting-binom.html

## 说明
按子集是否含指定元素分类，就是 Pascal 三角形中相邻两项相加的计数原因。

引用：`prop.binomial-coefficient-laws`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
