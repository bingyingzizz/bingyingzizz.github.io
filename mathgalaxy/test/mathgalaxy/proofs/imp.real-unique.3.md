# $\mathbb{Q}$ 稠密 $\implies$ 完备有序域与 $\mathbb{R}$ 同构
`imp.real-unique` · 推出 · strong 边 · 根 `../`

`lem.archimedean` Archimedes 性质 + `prop.rational-embedding` 有理数域到有序域的唯一嵌入 + `def.real` 实数系 ℝ + `thm.real-ordered-field` ℝ 是完备有序域 + `prop.archimedean-ordered-field-rational-density` 阿基米德有序域中有理数稠密 → `thm.real-unique` 完备有序域的唯一性

**② 造 $f$。** 对 $x\in K$ 令 $f(x)=\sup\{q':q\in\mathbb{Q},\ q<x\}$。集合非空（阿基米德性给出 $q<x$）且有上界（取有理数 $r>x$，则 $q'<r'$）。$K'$ 完备，故 $f(x)$ 存在。由目标域中有理数稠密，$q'$ 是所有严格小于它的有理数的最小上界，故 $f(q)=q'$。平移和乘以正数都是序同构，因而保持上确界（上界与最小上界都由序关系刻画）。下文可依次对两个变量取上确界；正数的有理下切集中只取正有理数也不改变上确界。

> 续见 proofs/imp.real-unique.4.md
