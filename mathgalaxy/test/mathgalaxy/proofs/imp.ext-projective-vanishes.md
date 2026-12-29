# 投射对象的平凡消解
`imp.ext-projective-vanishes` · 推出 · strong 边 · 根 `../`

`def.ext` 扩展群 Ext + `def.projective-object` 投射 / 内射对象 + `prop.hom-k-eq-hom-d` 以有界一侧的逐项内射或投射复形计算导出范畴的 Hom → `prop.ext-projective-vanishes` 投射对象没有高次 Ext

把 $P,M$ 放在零次。单项复形 $P[0]$ 是上有界投射复形。由 `prop.hom-k-eq-hom-d` 的源端比较，$\operatorname{Ext}^n(P,M)=\operatorname{Hom}_{D}(P[0],M[n])\cong\operatorname{Hom}_{\mathbf K}(P[0],M[n])$。当 $n>0$ 时两复形没有共同的非零次数，故链映射只有零映射。当 $n=0$ 时链映射正是 $P\to M$，而所有次数为负一的同伦均为零。因此不必另取 $M$ 的内射消解。
