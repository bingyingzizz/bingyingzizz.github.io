# $\mathbb{Q}$ 稠密 $\implies$ 完备有序域与 $\mathbb{R}$ 同构
`imp.real-unique` · 推出 · strong 边 · 根 `../`

`lem.archimedean` Archimedes 性质 + `prop.rational-embedding` 有理数域到有序域的唯一嵌入 + `def.real` 实数系 ℝ + `thm.real-ordered-field` ℝ 是完备有序域 + `prop.archimedean-ordered-field-rational-density` 阿基米德有序域中有理数稠密 → `thm.real-unique` 完备有序域的唯一性

理数 $u$ 使 $s/y<u<x$；令 $v=s/u$，它是有理数且 $v<y$，故 $s'=u'v'\le f(x)f(y)$；对一切 $s$ 取上确界得 $f(xy)\le f(x)f(y)$。一般符号由 $f(-x)=-f(x)$（由加法性）与 $f(0)=0$ 化归。
- 满射：给定 $y\in K'$，令 $x=\sup\{q\in\mathbb{Q}:q'<y\}\in K$（对 $K'$ 用阿基米德性，对 $K$ 用完备性）。则 $f(x)=y$：若有理数 $p<x$，则由上确界定义存在 $q>p$ 满足 $q'<y$，故 $p'<y$。反之，若 $p'<y$，由目标域的有理数稠密性可取 $p'<q'<y$，于是 $p<q\le x$。两个下切集相同，取上确界即得。
- $f$ 是保序的域同构，$f^{-1}$ 同样保序。

> 续见 proofs/imp.real-unique.6.md
