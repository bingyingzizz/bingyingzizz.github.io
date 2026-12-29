# 商构造 + $\mathbb{Z}$ 是整环 $\implies$ $\mathbb{Q}$ 是有序域
`imp.rat-ordered-field` · 推出 · strong 边 · 根 `../`

`def.rat` 有理数 ℚ + `thm.int-ring` ℤ 是交换整环 → `thm.rat-ordered-field` ℚ 是有序域

例如分配律：$\frac{a}{b}\left(\frac{c}{d} + \frac{e}{f}\right)$ 与 $\frac{ac}{bd} + \frac{ae}{bf}$ 都等于 $\frac{acf + ade}{bdf}$。
乘法的两种结合次序都给出 $(ace)/(bdf)$。对于加法，$(a/b + c/d) + e/f$ 与 $a/b + (c/d + e/f)$ 都等于 $(adf + bcf + bde)/(bdf)$。
**③ 乘法逆元。** $a/b \ne 0$ 即 $a \ne 0$；由 $\mathbb{Z}$ 无零因子，$ab \ne 0$，故 $b/a$ 合法，且 $(a/b)(b/a) = ab/ba = 1/1$。
**④ 序良定义。** 对 $b, d > 0$ 定义 $a/b \le c/d :\iff ad \le bc$。若 $a/b = a'/b'$、$c/d = c'/d'$（$b,d,b',d' > 0$），则 $ab' = a'b$、$cd' = c'd$。由 $b'd' > 0$ 与 $bd > 0$，
$$ad \le bc \iff adb'd' \le bcb'd' \iff a'd'(bd) \le b'c'(bd) \iff a'd' \le b'c' ,$$
故 $\le$ 与代表元无关。
**⑤ 全序。** 对任意 $a/b, c/d$（

> 续见 proofs/imp.rat-ordered-field.4.md
