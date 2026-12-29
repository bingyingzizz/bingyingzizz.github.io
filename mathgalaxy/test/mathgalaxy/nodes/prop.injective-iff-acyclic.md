# 内射与零调的等价　`prop.injective-iff-acyclic`
内射 $\iff$ 对一切左正合函子零调
layer 26 · 命题 · 复形与导出三角 · 同调代数
[在星图里打开](../#n=prop.injective-iff-acyclic)　·　[节点索引](../index.md)

所属主题 · [F-零调对象](./def.f-acyclic.md)

设 $\mathcal A$ 是有足够多内射对象的局部小阿贝尔范畴，$I\in\mathcal A$。以下等价：

1. $I$ 内射；
2. 对任一阿贝尔范畴 $\mathcal B$ 及任一左正合加法函子 $F:\mathcal A\to\mathcal B$，$I$ 为 $F$-无环对象；
3. 对每个 $M\in\mathcal A$，$I$ 为 $\operatorname{Hom}_{\mathcal A}(M,-)$-无环对象。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.injective-iff-acyclic.2.md)

refs: Le Stum, An introduction to condensed mathematics, Exercises 7.18, 7.26

## 说明
无环性指 $R^nF(I)=0$ 对所有 $n>0$。由`prop.ext-is-rhom`，充分性实际上只需对所有 $M$ 检验 $\operatorname{Ext}^1(M,I)=0$。不能只检验任意选定的一个函子：恒等函子正合，但 $\mathbb Z$ 在阿贝尔群范畴并不内射。

引用：`prop.injective-iff-acyclic`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
