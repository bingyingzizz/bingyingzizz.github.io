# 由反对称性排除严格比较中的回路
`imp.strict-order` · 推出 · strong 边 · 根 `../`

`def.poset` 偏序集 + `def.rel` 关系 + `def.strict-order` 严格偏序 + `def.total-order` 全序集 → `prop.strict-order` 严格偏序与非严格偏序的对应

**从偏序到严格偏序。** 按构造，没有 $x\prec x$。若 $x\prec y\prec z$，传递性给出 $x\preceq z$。假如 $x=z$，则 $x\preceq y$ 且 $y\preceq x$，由反对称性得 $x=y$，与 $x\prec y$ 矛盾。故 $x\prec z$。

**从严格偏序到偏序。** 添上所有相等对后，关系自反。设 $x\preceq y\preceq z$。若其中一处取等，结论就是另一处的关系，否则由严格偏序的传递性得 $x\prec z$。若 $x\preceq y$、$y\preceq x$ 而 $x\ne y$，则 $x\prec y\prec x$，传递性给出 $x\prec x$，矛盾。所以所得关系反对称。

> 续见 proofs/imp.strict-order.2.md
