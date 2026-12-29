# 沿增广拟同构比较导出 Hom
`imp.resolution-homotopy-from-hom-k-d` · 推出 · strong 边 · 根 `../`

`prop.module-category-properties` 模范畴的正合性与生成元 + `def.deleted-resolution` 删除消解 + `def.quasi-iso` 拟同构 + `def.derived-category` 导出范畴 + `prop.hom-k-eq-hom-d` 以有界一侧的逐项内射或投射复形计算导出范畴的 Hom + `def.homotopy` 同伦 + `def.homotopy-category` 同伦范畴 + `def.ext` 扩展群 Ext + `prop.derived-category-additive` 导出范畴的加法结构 → `prop.resolution-homotopy` 消解的同伦唯一性

**同伦类的唯一提升。** 记 `def.derived-category` 的局部化函子为 $L:\mathbf K(\mathcal A)\to D(\mathcal A)$，写 $\bar p=L([p])$、$\bar q=L([q])$。二者均可逆。因此在导出范畴中，沿同一个 $M[0]$ 的恒等态射恰有
$$\bar f=\bar q^{-1}\bar p:L(P^\bullet)\to L(Q^\bullet),\qquad \bar g=\bar p^{-1}\bar q:L(Q^\bullet)\to L(P^\bullet).$$
由 `prop.hom-k-eq-hom-d` 的上有界投射源版本，这两个态射分别有唯一的同伦类 $[f]$、$[g]$ 作为原像。任取

> 续见 proofs/imp.resolution-homotopy-from-hom-k-d.4.md
