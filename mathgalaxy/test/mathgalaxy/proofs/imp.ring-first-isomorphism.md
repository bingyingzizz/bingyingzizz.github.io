# 验证商上诱导映射
`imp.ring-first-isomorphism` · 推出 · strong 边 · 根 `../`

`prop.ring-kernel-image` 环同态的核与像 + `prop.quotient-ring-universal` 商环的泛性质 + `def.ring-hom` 环同态 → `thm.ring-first-isomorphism` 环的第一同构定理

由 `prop.ring-kernel-image`，$I=\ker f$ 是双边理想，像是含 $1_S$ 的子环。因 $f(1_R)=1_S\ne0$，故 $I$ 为真理想。

将 $f$ 的陪域限制为像，所得保幺环同态在 $I$ 上为零。由 `prop.quotient-ring-universal` 得满环同态 $R/I\to f(R)$，把 $r+I$ 送到 $f(r)$。又 $f(r)=f(s)$ 当且仅当 $r-s\in I$，故此映射为单射，从而是环同构。

> 若 $f:R\to S$ 为含幺环的保幺同态且 $1_S\ne0$，则 $\ker f$ 是真双边理想，$\operatorname{im}f$ 是含 $1_S$ 的子环。典范环同构 $R/\ker f\xrightarrow{\sim}\operatorname{im}f$ 由 $r+\ker f\mapsto f(r)$ 给出。
