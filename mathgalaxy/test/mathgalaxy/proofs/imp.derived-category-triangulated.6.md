# 用屋顶把公理提升到同伦范畴再局部化
`imp.derived-category-triangulated` · 推出 · strong 边 · 根 `../`

`def.triangulated-category` 三角范畴 + `def.derived-category` 导出范畴 + `def.localization` 范畴的局部化 + `def.quasi-iso` 拟同构 + `prop.derived-category-additive` 导出范畴的加法结构 + `prop.homotopy-category-triangulated` 同伦范畴的三角结构 + `prop.derived-roof` 导出范畴的屋顶表示 + `prop.k-calculus-fractions` K(A) 允许分式演算 + `prop.calculus-of-fractions` 分式演算下的局部化 + `cor.cohomology-cohomological-functor` 导出三角的上同调长列 + `thm.five-lemma` 五引理 + `prop.quasi-iso-triangle` 三角中的拟同构 → `prop.derived-category-triangulated` 导出范畴的三角结构

**TR2。** 对三角 $S=(u,v,w)$，令 $R(S)=(v,w,-u[1])$，$R^{-1}(S)=(-w[-1],u,v)$。两者互逆，保持三角同构，并与 $Q$ 相容。由 $\mathbf K(\mathcal A)$ 中的 TR2，两者都保持那里的导出三角。因此 $S$ 同构于其中某个导出三角的像，当且仅当 $R(S)$ 如此。

> 续见 proofs/imp.derived-category-triangulated.7.md
