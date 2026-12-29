# 集合的有效商与正则满射　`prop.set-effective-quotient`
集合上的等价关系都有效，满射是其核对的余等化子
layer 17 · 命题 · 层与拓扑 · 范畴论
[在星图里打开](../#n=prop.set-effective-quotient)　·　[节点索引](../index.md)

在集合范畴中，每个等价关系 $R\subseteq X\times X$ 都是有效的。具体地，设 $q:X\to X/R$ 为自然投影，则 $q$ 是 $R\rightrightarrows X$ 两个投影的余等化子，且
$$R\cong X\times_{X/R}X.$$
对任意函数 $f:X\to Y$，把核对 $X\times_Y X$ 看作 $X$ 上的等价关系，由它得到的商集与 $f(X)$ 典范双射。特别地，若 $f$ 满射，则 $f$ 是自身核对的余等化子，从而是正则满态射。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.set-effective-quotient.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.set-effective-quotient.5.md)

refs: B. Le Stum, An introduction to condensed mathematics (10 March 2025), Definition 3.1.4, Exercise 3.4 and the following examples, pp. 59–60.

引用：`prop.set-effective-quotient`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
