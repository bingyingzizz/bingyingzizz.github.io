# 表示的两个定义等价　`thm.represented-criterion`
万有元素与可表示性
layer 17 · 定理 · 预层与米田 · 范畴论
[在星图里打开](../#n=thm.represented-criterion)　·　[节点索引](../index.md)

所属主题 · [表示函子](./def.representable.md)

设 $\mathcal C$ 局部小，$F:\mathcal C\to\mathbf{Set}$。固定 $X\in\mathcal C$。存在使 $(X,s)$ 万有的 $s\in F(X)$，当且仅当 $h^X\cong F$。

更精确地，这些 $s$ 与自然同构 $h^X\implies F$ 一一对应，分量把 $f:X\to Y$ 送到 $F(f)(s)$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.represented-criterion.2.md)

refs: Bernard Le Stum, An introduction to condensed mathematics (2025-03-10), Proposition 1.2.7, p. 19；Tom Leinster, Basic Category Theory (arXiv:1612.09375v2), Corollary 4.3.3, p. 100

## 说明
给出万有元素 $s\in F(X)$，就同时指定了表示同构的每个分量。反向只需在 $X$ 处把这个同构作用于 $1_X$，见 `lem.yoneda`。

引用：`thm.represented-criterion`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
