# Cantor 定理　`thm.cantor`
Cantor 定理：$\#A < \#\mathcal{P}(A)$
layer 9 · 定理 · 基数与等势 · 集合论
[在星图里打开](../#n=thm.cantor)　·　[节点索引](../index.md)

对任意集合 $A$：

$$\#A < \#\mathcal{P}(A)$$

具体地说，$a \mapsto \{a\}$ 是从 $A$ 到 $\mathcal{P}(A)$ 的单射，而从 $A$ 到 $\mathcal{P}(A)$ 没有满射，因此也没有双射。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.cantor.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./thm.cantor.3.md)

refs: K. Kunen, Set Theory (1980), I.10, Theorem 10.15, p. 29（陈述，图中另证）

外部：Wikipedia https://en.wikipedia.org/wiki/Cantor%27s_theorem · nLab https://ncatlab.org/nlab/show/Cantor%27s+theorem

## 说明
从自然数集出发反复取幂集，得到 $\aleph_0<2^{\aleph_0}<2^{2^{\aleph_0}}<\cdots$。每个基数之上都有更大的基数，所以没有最大的基数。

$A=\emptyset$ 时，$\mathcal P(\emptyset)=\{\emptyset\}$ 恰有一个元素，结论仍成立。

引用：`thm.cantor`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
