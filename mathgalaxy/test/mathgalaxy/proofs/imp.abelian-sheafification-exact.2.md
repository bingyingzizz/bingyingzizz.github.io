# 在有限积上检验群运算与伴随
`imp.abelian-sheafification-exact` · 推出 · strong 边 · 根 `../`

`thm.sheafification` 层化 + `thm.abelian-sheaf-equiv` 阿贝尔层即拓扑斯里的阿贝尔群 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `def.exact-functor` 正合函子 + `def.abelian-presheaf` 阿贝尔群预层 + `def.additive-functor` 加法函子 + `thm.functor-category-pointwise-limits` 函子范畴的逐对象极限与余极限 → `prop.abelian-sheafification-exact` 阿贝尔层化的正合性

给定阿贝尔层 $M$，集合值伴随将 $P\to iM$ 唯一延拓为 $P^\sharp\to M$。若原映射可加，延拓保持加法所需的两个映射 $P^\sharp\times P^\sharp\to M$ 沿 $P\times P$ 的层化单位复合后相等，由延拓唯一性它们相等。反之，单位与群运算相容，故限制群同态仍为群同态。因此有自然同构
$$\operatorname{Hom}(aP,M)\cong\operatorname{Hom}(P,iM).$$
含入全忠实，所以 $aiM\cong M$。

> 续见 proofs/imp.abelian-sheafification-exact.3.md
