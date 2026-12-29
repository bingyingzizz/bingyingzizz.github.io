# 正合因子让谱序列退化　`prop.derived-functor-exact-factor`
$F$ 正合 $\implies R^{n}G(FK) \cong R^{n}(G \circ F)(K)$
layer 35 · 命题 · 过滤与谱序列 · 同调代数
[在星图里打开](../#n=prop.derived-functor-exact-factor)　·　[节点索引](../index.md)

一般结论 · [Grothendieck 谱序列](./cor.grothendieck-spectral.md)
所属主题 · [左/右导出函子](./def.right-derived-functor.md)

设 $\mathcal A\xrightarrow{F}\mathcal B\xrightarrow{G}\mathcal C$ 为阿贝尔范畴间的左正合加法函子，$\mathcal A,\mathcal B$ 有足够多内射，且 $F$ 将内射对象送到 $G$-零调对象。对 $K\in\mathcal A$ 和 $n\ge0$：

- 若 $F$ 正合，则 $R^nG(FK)\cong R^n(G\circ F)(K)$。
- 若 $G$ 正合，则 $G(R^nF(K))\cong R^n(G\circ F)(K)$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.derived-functor-exact-factor.2.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025), Exercise 7.35, p. 135

## 说明
两式都来自同一个复合函子的谱序列。

引用：`prop.derived-functor-exact-factor`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
