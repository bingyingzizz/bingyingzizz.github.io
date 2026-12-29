# 导数为零时指数全被 $p$ 整除，对次数归纳
`imp.irreducible-frobenius-form` · 推出 · strong 边 · 根 `../`

`cor.irreducible-inseparable` 不可约多项式的重根判据 + `def.formal-derivative` 形式导数 + `def.irreducible-poly` 不可约多项式 + `prop.perfect-field-polynomial-criterion` 完全域的不可约多项式判据 → `thm.irreducible-frobenius-form` 正特征不可约多项式的标准形式

**重根。** 由 `cor.irreducible-inseparable`，$f$ 有重根当且仅当 $f'=0$。$e\ge1$ 时 $f$ 的每个非零非常数项的指数都被 $p$ 整除，故 $f'=0$；$e=0$ 时 $f'=g'\ne0$。

**非完全性。** 若 $e\ge1$，上一步说明不可约多项式 $f$ 有重根。由 `prop.perfect-field-polynomial-criterion`，$F$ 不是完全域。反过来说，完全域上的不可约多项式都没有重根。

> 结论：特征 $p$ 的域上，不可约多项式 $f$ 唯一写成 $g(x^{p^e})$，其中 $e\in\mathbb Z_{\ge0}$，$g$ 不可约且 $g'\ne0$。$f$ 有重根当且仅当 $e\ge1$，而这在完全域上不会发生。
