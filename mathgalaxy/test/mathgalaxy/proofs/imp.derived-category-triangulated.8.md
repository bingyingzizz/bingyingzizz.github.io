# 用屋顶把公理提升到同伦范畴再局部化
`imp.derived-category-triangulated` · 推出 · strong 边 · 根 `../`

`def.triangulated-category` 三角范畴 + `def.derived-category` 导出范畴 + `def.localization` 范畴的局部化 + `def.quasi-iso` 拟同构 + `prop.derived-category-additive` 导出范畴的加法结构 + `prop.homotopy-category-triangulated` 同伦范畴的三角结构 + `prop.derived-roof` 导出范畴的屋顶表示 + `prop.k-calculus-fractions` K(A) 允许分式演算 + `prop.calculus-of-fractions` 分式演算下的局部化 + `cor.cohomology-cohomological-functor` 导出三角的上同调长列 + `thm.five-lemma` 五引理 + `prop.quasi-iso-triangle` 三角中的拟同构 → `prop.derived-category-triangulated` 导出范畴的三角结构

 Ore 条件，取拟同构 $r:X_1\to X$ 与 $e:X_1\to Y$ 使 $fsr=te$。此时
$$Q(v_1e)=vQ(t)Q(e)=vQ(f)Q(sr)=Q(f')uQ(sr)=Q(f'u_1r).$$
由 `prop.calculus-of-fractions` 中分式相等的条件，再沿某个拟同构 $X_2\to X_1$ 预合成后，$v_1e=f'u_1r$ 在 $\mathbf K(\mathcal A)$ 中成立。用 $X_2$ 

> 续见 proofs/imp.derived-category-triangulated.9.md
