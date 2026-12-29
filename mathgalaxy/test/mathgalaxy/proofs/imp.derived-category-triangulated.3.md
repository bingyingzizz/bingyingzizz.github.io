# 用屋顶把公理提升到同伦范畴再局部化
`imp.derived-category-triangulated` · 推出 · strong 边 · 根 `../`

`def.triangulated-category` 三角范畴 + `def.derived-category` 导出范畴 + `def.localization` 范畴的局部化 + `def.quasi-iso` 拟同构 + `prop.derived-category-additive` 导出范畴的加法结构 + `prop.homotopy-category-triangulated` 同伦范畴的三角结构 + `prop.derived-roof` 导出范畴的屋顶表示 + `prop.k-calculus-fractions` K(A) 允许分式演算 + `prop.calculus-of-fractions` 分式演算下的局部化 + `cor.cohomology-cohomological-functor` 导出三角的上同调长列 + `thm.five-lemma` 五引理 + `prop.quasi-iso-triangle` 三角中的拟同构 → `prop.derived-category-triangulated` 导出范畴的三角结构

**同构判据。** 上同调函子 $H^n$ 把拟同构变为同构，由 `def.localization` 经 $Q$ 分解。由 `cor.cohomology-cohomological-functor`，$D(\mathcal A)$ 的导出三角仍给出上同调长正合列。设 $(u,v,w)$ 是导出三角之间的态射，$u,v$ 可逆。由 `thm.five-lemma`，每个 

> 续见 proofs/imp.derived-category-triangulated.4.md
