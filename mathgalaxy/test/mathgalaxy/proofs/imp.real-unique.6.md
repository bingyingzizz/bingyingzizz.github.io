# $\mathbb{Q}$ 稠密 $\implies$ 完备有序域与 $\mathbb{R}$ 同构
`imp.real-unique` · 推出 · strong 边 · 根 `../`

`lem.archimedean` Archimedes 性质 + `prop.rational-embedding` 有理数域到有序域的唯一嵌入 + `def.real` 实数系 ℝ + `thm.real-ordered-field` ℝ 是完备有序域 + `prop.archimedean-ordered-field-rational-density` 阿基米德有序域中有理数稠密 → `thm.real-unique` 完备有序域的唯一性

**③ 唯一。** 设 $g:K\to K'$ 也是序域同构。$g$ 在 $\mathbb{Q}$ 上等于 $q\mapsto q'$（①）。对 $x\in K$，$x=\sup\{q:q<x\}$（稠密），而序同构保上确界：$g(x)=\sup\{g(q):q<x\}=\sup\{q':q<x\}=f(x)$。取逆给出定理所写方向 $\mathbb R\to K$ 的同构。若该方向还有另一个同构，其逆也必须等于 $f$，故唯一。$\blacksquare$
