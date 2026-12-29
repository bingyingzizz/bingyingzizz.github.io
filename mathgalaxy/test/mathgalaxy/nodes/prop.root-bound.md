# 根的个数不超过次数　`prop.root-bound`
$\deg f = n$ 时 $f$ 至多有 $n$ 个根（计重数）
layer 10 · 命题 · 多项式与因式分解 · 抽象代数
[在星图里打开](../#n=prop.root-bound)　·　[节点索引](../index.md)

所属主题 · [一元多项式](./def.polynomial.md)

设 $R$ 是整环，$0\ne f\in R[x]$ 的次数为 $n$。将它在 $R$ 中的全部互异根记为 $a_1,\ldots,a_m$。则
$$f=\prod_{i=1}^m(x-a_i)^{e_i}h,\qquad \sum_{i=1}^m e_i\le n,$$
其中 $h$ 在 $R$ 中无根，$e_i$ 是使 $(x-a_i)^{e_i}\mid f$ 的最大整数，称为根的重数。因此 $m\le n$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.root-bound.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.root-bound.3.md)

refs: J. S. Milne, Fields and Galois Theory, v5.10, 1.7, p. 10, Exercise 1-3(a–c), p. 26（互异根数上界。重数之和的估计由反复提出一次因式推导）；S. New, PMATH 347, Spring 2024, Ch. 12, Theorem 12.8, p. 3（整环上互异根和计重数根数上界）

> 说明见 `notes/prop.root-bound.md`

引用：`prop.root-bound`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
