# 截取内射消解尾部并分裂一阶扩张
`imp.id-vanishing` · 推出 · strong 边 · 根 `../`

`def.injective-dimension` 内射维数 + `thm.mod-enough-injectives` 足够多内射对象 + `thm.ext-balanced` 扩展群的双边算法 + `thm.ext1-extensions` 一阶扩展的分类 + `def.injective-module` 内射模 → `prop.id-vanishing` 内射维数与消失

由 `thm.mod-enough-injectives`，可任取 $M$ 的内射消解。按 `thm.ext-balanced`，从 $I^n$ 开始的尾部是 $C^n$ 的内射消解，原复形第 $n+1$ 次与尾部第一次的三项及相邻微分一致。因此
$$\operatorname{Ext}^{n+1}_R(N,M)\cong\operatorname{Ext}^1_R(N,C^n).$$
若 (4) 成立，取 $N=C^{n+1}$。由 `thm.ext1-extensions`，对应于 $0\to C^n\to I^n\to C^{n+1}\to0$ 的扩张为零，故分裂。于是 $C^n$ 是内射模 $I^n$ 的直和项。按 `def.injective-module` 的延拓性质，将映入该直和项的映射先复合含入，在 $I^n$ 中延拓，再复合投影，故 $C^n$ 也内射，得到 (2)。由 (2) 截断原消解于 $C^n$，即得长度至多 $n$ 的内射消解，回到 (

> 续见 proofs/imp.id-vanishing.3.md
