# 逐次嵌入锥微分的余核，构造下有界内射替代
`imp.bounded-injective-replacement` · 推出 · strong 边 · 根 `../`

`prop.hom-k-eq-hom-d` 以有界一侧的逐项内射或投射复形计算导出范畴的 Hom + `def.enough-injectives` 足够多内射对象 + `def.mapping-cone` 映射锥 + `prop.quasi-iso-cone-acyclic` 拟同构的锥判据 + `thm.equivalence-criterion` 等价函子的判据 + `prop.image-kernel-cokernel` 像就是余核的核 → `thm.k-plus-injectives` 下有界内射复形与导出范畴

由`prop.hom-k-eq-hom-d`，局部化限制到下有界内射复形是全忠实的（该证明只用有限链与预复合双射，限制到下有界复形后逐步照用）。在较大宇宙中选取代表，由 `thm.equivalence-criterion`，只需再证本质满。

> 续见 proofs/imp.bounded-injective-replacement.2.md
