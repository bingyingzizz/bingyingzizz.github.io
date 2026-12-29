# 遗忘函子保持小滤过余极限并反映同构
`imp.fp-abelian-set-hom-equivalence` · 推出 · strong 边 · 根 `../`

`def.finitely-presented` 有限可表示对象 + `def.finitely-presented-abelian` 阿贝尔范畴中的有限可表示对象 + `prop.filtered-finite-cocones` 滤过性的有限余锥判据 + `def.category-of-abelian-groups` 阿贝尔群范畴 Ab → `prop.fp-abelian-set-hom-equivalence` 有限可表示对象的群值与集合值判据等价

在给定的阿贝尔范畴中，复合对加法分配，故固定源对象的 Hom 函子可取值于阿贝尔群。令 $U:\mathbf{Ab}\to\mathbf{Set}$ 为 `def.forgetful-functor`。先说明 $U$ 保小滤过余极限。取小滤过图的底集余极限；由 `prop.filtered-finite-cocones`，有限多个代表以及它们之间的相等见证可送到共同阶段。把两个代表送到共同阶段后做加法，负元及零元同理，所得运算与选择无关，并在共同阶段检验阿贝尔群公理。相容的群同态在底集余极限上诱导唯一映射， 由该构造它仍是群同态。因此这个群满

> 续见 proofs/imp.fp-abelian-set-hom-equivalence.2.md
