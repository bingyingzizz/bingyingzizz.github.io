# 导数为零时指数全被 $p$ 整除，对次数归纳
`imp.irreducible-frobenius-form` · 推出 · strong 边 · 根 `../`

`cor.irreducible-inseparable` 不可约多项式的重根判据 + `def.formal-derivative` 形式导数 + `def.irreducible-poly` 不可约多项式 + `prop.perfect-field-polynomial-criterion` 完全域的不可约多项式判据 → `thm.irreducible-frobenius-form` 正特征不可约多项式的标准形式

**唯一性。** 设 $g\bigl(x^{p^{e}}\bigr)=h\bigl(x^{p^{d}}\bigr)=f(x)$ 且 $g',h'$ 都非零，不妨 $d\le e$。比较系数得 $h(y)=g\bigl(y^{p^{e-d}}\bigr)$。若 $d<e$，右端的导数为零，与 $h'\ne0$ 矛盾。故 $d=e$，从而 $g=h$。

> 续见 proofs/imp.irreducible-frobenius-form.3.md
