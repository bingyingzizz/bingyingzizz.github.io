# 导数为零时指数全被 $p$ 整除，对次数归纳
`imp.irreducible-frobenius-form` · 推出 · strong 边 · 根 `../`

`cor.irreducible-inseparable` 不可约多项式的重根判据 + `def.formal-derivative` 形式导数 + `def.irreducible-poly` 不可约多项式 + `prop.perfect-field-polynomial-criterion` 完全域的不可约多项式判据 → `thm.irreducible-frobenius-form` 正特征不可约多项式的标准形式

**存在性。** 对 $\deg f$ 归纳。若 $f'\ne0$，取 $e=0$、$g=f$。若 $f'=0$，写 $f=\sum_i c_ix^{i}$，则 $ic_i=0$，故 $p\nmid i$ 时 $c_i=0$，于是 $f(x)=h(x^{p})$，其中 $h$ 属于 $F[x]$，且 $1\le\deg h<\deg f$。$h$ 的非平凡分解代入 $x^{p}$ 后给出 $f$ 的非平凡分解，故 $h$ 不可约。对 $h$ 用归纳假设即得。

> 续见 proofs/imp.irreducible-frobenius-form.2.md
