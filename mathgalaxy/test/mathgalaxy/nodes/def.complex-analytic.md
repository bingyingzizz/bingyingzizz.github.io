# 解析函数　`def.complex-analytic`
复解析函数：局部可展为收敛幂级数
layer 23 · 定义 · Cauchy 理论 · 复变函数
[在星图里打开](../#n=def.complex-analytic)　·　[节点索引](../index.md)

设 $U\subset\mathbb C$ 是开集，$f:U\to\mathbb C$。若对每个 $a\in U$，存在 $r>0$ 及复数列 $(c_n)_{n\ge0}$，使得 $B(a,r)\subset U$，且对每个 $z\in B(a,r)$，幂级数
$$\sum_{n=0}^\infty c_n(z-a)^n$$
收敛，其和为 $f(z)$，称 $f$ 在 $U$ 上解析。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.complex-analytic.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.complex-analytic.3.md)

refs: 王晓光《复变函数》，高等教育出版社，2025，§11.1；Ahlfors, Complex Analysis, Ch. 5 · Series and Product Developments

## 说明
复可微的概念见 `def.holomorphic`；在开集上全纯与解析等价是 `prop.holomorphic-analytic-equivalence` 的结论，并非定义。

引用：`def.complex-analytic`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
