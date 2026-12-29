# 内部 Hom 复形　`def.internal-hom-complex`　·　续页（第 2 页）
[在星图里打开](../#n=def.internal-hom-complex)　·　第 1 页 [nodes/def.internal-hom-complex.md](./def.internal-hom-complex.md)

## 陈述（续）
设 $\mathcal A$ 是具有可数积的加法范畴，并给定双加性内 Hom 双函子 $\underline{\operatorname{Hom}}_{\mathcal A}:\mathcal A^{\mathrm{op}}\times\mathcal A\to\mathcal A$（即在给定张量下表示普通态射的内 Hom）。给定两个上链复形 $K^\bullet,L^\bullet$，**内部 Hom 复形**的第 $n$ 度为
$$\underline{\operatorname{Hom}}^n(K^\bullet,L^\bullet)=\prod_{p\in\mathbb Z}\underline{\operatorname{Hom}}_{\mathcal A}(K^p,L^{p+n}).$$
这里积在 $\mathcal A$ 中取。其微分由第 $p$ 个积投影的后复合与第 $p+1$ 个积投影的前复合之带符号差确定，简记为
$$(\partial f)^p=d_L^{p+n}\circ f^p-(-1)^n f^{p+1}\circ d_K^p.$$
该记号指内 Hom 对象间的态射，不假设一般范畴对象具有元素。

> 续见 [nodes/def.internal-hom-complex.3.md](./def.internal-hom-complex.3.md)
