# 解析环　`def.analytic-ring`　·　说明
根 `../`

两端都在底层凝聚态 $A$-模范畴中计算。预解析环的数据给出比较映射，解析性要求它对指定的整类复形都是同构。

下划线表示内导出 Hom，它是带 $A$-线性条件的内 Hom 的导出版本；普通内 Hom 的参数化思想见 `def.internal-hom`。第二变量为复形、第一变量为模时，对同一测试界内极不连通紧 Hausdorff 空间 $U$，其在 $U$ 上的取值为
$$\underline{\operatorname{RHom}}_A(M,C)(U)
\simeq\operatorname{RHom}_A(M\otimes_{\mathbb Z}\mathbb Z[U],C).$$
右端是底层凝聚态模范畴的普通导出 Hom，取值于阿贝尔群的导出范畴；左端是凝聚态阿贝尔群值的内导出 Hom。只看单点上的普通 Hom 会同时丢掉测试空间参数和高次信息。

> 续见 notes/def.analytic-ring.2.md
