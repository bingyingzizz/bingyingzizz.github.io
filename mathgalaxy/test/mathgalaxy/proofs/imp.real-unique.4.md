# $\mathbb{Q}$ 稠密 $\implies$ 完备有序域与 $\mathbb{R}$ 同构
`imp.real-unique` · 推出 · strong 边 · 根 `../`

`lem.archimedean` Archimedes 性质 + `prop.rational-embedding` 有理数域到有序域的唯一嵌入 + `def.real` 实数系 ℝ + `thm.real-ordered-field` ℝ 是完备有序域 + `prop.archimedean-ordered-field-rational-density` 阿基米德有序域中有理数稠密 → `thm.real-unique` 完备有序域的唯一性

- 严格保序：$x<y$ 时由 $\mathbb{Q}$ 稠密取 $q,r$ 使 $x<q<r<y$，则 $f(x)\le q'<r'\le f(y)$。
- 加法：设有理数 $p<x$、$q<y$，则 $p+q<x+y$，$p'+q'=(p+q)'\le f(x+y)$，对 $p,q$ 取上确界 $f(x)+f(y)\le f(x+y)$。反向：任取有理数 $s<x+y$。因 $s-y<x$，由稠密性取有理数 $u$ 使 $s-y<u<x$；则 $s-u$ 是有理数且 $s-u<y$，故 $s'=u'+(s-u)'\le f(x)+f(y)$。对一切 $s<x+y$ 取上确界得 $f(x+y)\le f(x)+f(y)$。
- 乘法：先对 $x,y>0$。有理数 $0<p<x$、$0<q<y$ 给 $pq<xy$，$p'q'\le f(xy)$，取上确界 $f(x)f(y)\le f(xy)$。反向：设有理数 $0<s<xy$，则 $s/y<x$，由稠密性取有

> 续见 proofs/imp.real-unique.5.md
