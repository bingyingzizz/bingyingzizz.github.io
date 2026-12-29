# 普通 Hom 复形　`def.hom-complex`
普通 Hom 复形
layer 17 · 定义 · 复形与导出三角 · 同调代数
[在星图里打开](../#n=def.hom-complex)　·　[节点索引](../index.md)

设 $\mathcal A$ 是局部小的加法范畴，$K^\bullet,L^\bullet$ 是上链复形。**普通 Hom 复形**是取值于阿贝尔群范畴的复形，其第 $n$ 度为所有次数为 $n$ 的逐项态射族：
$$\operatorname{Hom}_{\mathrm{ord}}^n(K^\bullet,L^\bullet)=\prod_{p\in\mathbb Z}\operatorname{Hom}_{\mathcal A}(K^p,L^{p+n}).$$
对 $f=(f^p)_p$，微分 $\partial$ 从第 $n$ 度到第 $n+1$ 度由
$$(\partial f)^p=d_L^{p+n}\circ f^p-(-1)^n f^{p+1}\circ d_K^p.$$
给出。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.hom-complex.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./def.hom-complex.4.md)

refs: The Stacks Project, Tag 09L9, https://stacks.math.columbia.edu/tag/09L9 (Example 22.26.6, additive category complexes).

> 说明见 `notes/def.hom-complex.md`

引用：`def.hom-complex`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
