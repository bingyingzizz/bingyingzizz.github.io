# 闭映射的邻域基　`prop.closed-map-neighborhood-basis`
闭映射下 $\pi^{-1}(A)$ 的邻域基
layer 6 · 命题 · 拓扑空间的基本语汇 · 拓扑学
[在星图里打开](../#n=prop.closed-map-neighborhood-basis)　·　[节点索引](../index.md)

设 $\pi:Y\to X$ 是连续的闭映射，$A\subseteq X$。则当 $U$ 遍历 $A$ 的所有邻域时，$\pi^{-1}(U)$ 构成 $\pi^{-1}(A)$ 的邻域基。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.closed-map-neighborhood-basis.2.md)

refs: Le Stum, An introduction to condensed mathematics, Exercise 8.6, p. 151, https://perso.univ-rennes1.fr/bernard.le-stum/bernard.le-stum/Documents_files/CondensedBook.pdf#page=151

## 说明
闭映射条件不能省去。投影 $\pi:\mathbb R^2\to\mathbb R$，$(x,y)\mapsto x$ 连续但不是闭映射。取 $A=\{0\}$，则 $\{(x,y):|xy|<1\}$ 是 $\pi^{-1}(A)$ 的邻域，却不包含任何 $\pi^{-1}(U)=U\times\mathbb R$，因为 $U$ 含有非零的 $x$，而 $y$ 可以任意大。

引用：`prop.closed-map-neighborhood-basis`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
