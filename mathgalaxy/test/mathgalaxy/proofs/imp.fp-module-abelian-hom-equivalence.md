# 左模范畴的相同比较与有限自由表示
`imp.fp-module-abelian-hom-equivalence` · 推出 · strong 边 · 根 `../`

`def.finitely-presented-abelian` 阿贝尔范畴中的有限可表示对象 + `def.finitely-presented-module` 有限可表示模 + `prop.module-category-properties` 模范畴的正合性与生成元 + `prop.finitely-presented-module-criterion` 有限可表示模的有限自由表示判据 → `prop.fp-module-abelian-hom-equivalence` 左模范畴的有限可表示条件与阿贝尔条件等价

由 `prop.module-category-properties`，任意含幺环 $R$ 的左模范畴是具有所有小余极限的阿贝尔范畴，且滤过余极限正合，有生成元 $R$，因而是 Grothendieck 范畴。固定左模 $M$，两层定义都在同一范畴取小滤过图与余极限，两边 Hom 都是左模同态组成的阿贝尔群，比较映射同为阶段态射与余锥箭头的复合。因此 `def.finitely-presented-abelian` 在这里恰是 `def.finitely-presented-module`。

> 续见 proofs/imp.fp-module-abelian-hom-equivalence.2.md
