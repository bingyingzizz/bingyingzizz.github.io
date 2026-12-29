# 沿增广拟同构比较导出 Hom
`imp.resolution-homotopy-from-hom-k-d` · 推出 · strong 边 · 根 `../`

`prop.module-category-properties` 模范畴的正合性与生成元 + `def.deleted-resolution` 删除消解 + `def.quasi-iso` 拟同构 + `def.derived-category` 导出范畴 + `prop.hom-k-eq-hom-d` 以有界一侧的逐项内射或投射复形计算导出范畴的 Hom + `def.homotopy` 同伦 + `def.homotopy-category` 同伦范畴 + `def.ext` 扩展群 Ext + `prop.derived-category-additive` 导出范畴的加法结构 → `prop.resolution-homotopy` 消解的同伦唯一性

在导出范畴中，$\bar g\bar f=1_{L(P^\bullet)}$、$\bar f\bar g=1_{L(Q^\bullet)}$。再用两次源端比较的单射性，得 $[gf]=[1_P]$、$[fg]=[1_Q]$。按 `def.homotopy-category`，也就是 $gf\sim1_P$、$fg\sim1_Q$。若第三条投射消解 $T^\bullet$ 的增广记为 $r$，局部化后比较态射的复合是 $(\bar r^{-1}\bar q)(\bar q^{-1}\bar p)=\bar r^{-1}\bar p$；由源端比较的单射性，三条消解的典范比较同伦类也满足这一复合关系，其中 $\bar r=L([r])$。

> 续见 proofs/imp.resolution-homotopy-from-hom-k-d.6.md
