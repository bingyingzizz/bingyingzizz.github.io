# 沿增广拟同构比较导出 Hom
`imp.resolution-homotopy-from-hom-k-d` · 推出 · strong 边 · 根 `../`

`prop.module-category-properties` 模范畴的正合性与生成元 + `def.deleted-resolution` 删除消解 + `def.quasi-iso` 拟同构 + `def.derived-category` 导出范畴 + `prop.hom-k-eq-hom-d` 以有界一侧的逐项内射或投射复形计算导出范畴的 Hom + `def.homotopy` 同伦 + `def.homotopy-category` 同伦范畴 + `def.ext` 扩展群 Ext + `prop.derived-category-additive` 导出范畴的加法结构 → `prop.resolution-homotopy` 消解的同伦唯一性

**计算 Ext。** 固定左模 $N$ 与 $n\ge0$，把 $N$ 看成零次复形。由 `def.ext`、投射源的 Hom 比较以及增广的可逆性，
$$\begin{aligned}\operatorname{Ext}^n_R(M,N)&=\operatorname{Hom}_{D(\mathcal A)}(M[0],N[n])\\
&\cong\operatorname{Hom}_{D(\mathcal A)}(P^\bullet,N[n])\\
&\cong\operatorname{Hom}_{\mathbf K(\mathcal A)}(P^\bullet,N[n]).\end{aligned}$$
第一个同构由预复合 $\bar p$ 给出，第二个是局部化比较的逆。由 

> 续见 proofs/imp.resolution-homotopy-from-hom-k-d.7.md
