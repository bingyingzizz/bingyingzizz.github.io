# 用屋顶把公理提升到同伦范畴再局部化
`imp.derived-category-triangulated` · 推出 · strong 边 · 根 `../`

`def.triangulated-category` 三角范畴 + `def.derived-category` 导出范畴 + `def.localization` 范畴的局部化 + `def.quasi-iso` 拟同构 + `prop.derived-category-additive` 导出范畴的加法结构 + `prop.homotopy-category-triangulated` 同伦范畴的三角结构 + `prop.derived-roof` 导出范畴的屋顶表示 + `prop.k-calculus-fractions` K(A) 允许分式演算 + `prop.calculus-of-fractions` 分式演算下的局部化 + `cor.cohomology-cohomological-functor` 导出三角的上同调长列 + `thm.five-lemma` 五引理 + `prop.quasi-iso-triangle` 三角中的拟同构 → `prop.derived-category-triangulated` 导出范畴的三角结构

**TR1。** 同构封闭性来自定义，恒等态射的三角来自 $\mathbf K(\mathcal A)$。给定 $\varphi:QK\to QL$，写 $\varphi=Q(f)Q(s)^{-1}$，其中 $s:X\to K$ 是拟同构。把 $f:X\to L$ 的锥三角的像沿 $Q(s)$ 改换第一项，就得到以 $\varphi$ 为首箭头的导出三角。

> 续见 proofs/imp.derived-category-triangulated.6.md
