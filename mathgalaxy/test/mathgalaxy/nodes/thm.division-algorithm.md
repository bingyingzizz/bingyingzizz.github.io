# 带余除法　`thm.division-algorithm`
带余除法（$K[x]$ 是 Euclid 整环）
layer 11 · 定理 · 多项式与因式分解 · 抽象代数
[在星图里打开](../#n=thm.division-algorithm)　·　[节点索引](../index.md)

一般结论 · [首项系数为单位的多项式带余除法](./thm.unit-leading-polynomial-division.md)

设 $K$ 是域，$f,g\in K[x]$ 且 $g\ne0$。则存在唯一的商 $q\in K[x]$ 和余式 $r\in K[x]$，满足
$$f=qg+r,$$
其中 $r=0$，或 $r\ne0$ 且 $\deg r<\deg g$。
因此 $K[x]$ 是 **Euclid 整环**，以非零多项式的次数为 Euclid 函数。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.division-algorithm.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.division-algorithm.4.md)

refs: J. S. Milne, Fields and Galois Theory, v5.10, 1.6, p. 10（带余除法与 Euclid 整环）

## 说明
消去最高次项时要除以除式的首项系数。在 $\mathbb Z[x]$ 中用 $2x+1$ 除 $x^2$，若要余式为常数，商的首项系数就得是 $1/2$。

引用：`thm.division-algorithm`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
