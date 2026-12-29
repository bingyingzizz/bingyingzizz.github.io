# 商构造 + $\mathbb{Z}$ 是整环 $\implies$ $\mathbb{Q}$ 是有序域
`imp.rat-ordered-field` · 推出 · strong 边 · 根 `../`

`def.rat` 有理数 ℚ + `thm.int-ring` ℤ 是交换整环 → `thm.rat-ordered-field` ℚ 是有序域

$b, d > 0$），$\mathbb{Z}$ 的三分律给出 $ad < bc$、$ad = bc$、$ad > bc$ 恰有一种成立，分别对应 $<$、$=$、$>$。传递性可把任意三个分数通分到同一个正分母，再用整数序的传递性。故 $\le$ 是全序；反对称性来自「$ad \le bc$ 且 $bc \le ad$」推出 $ad = bc$。
**⑥ 与加法相容。** 设 $a/b \le c/d$，即 $ad \le bc$。对任意 $e/f$（$f > 0$），
$$\frac{a}{b} + \frac{e}{f} = \frac{af + be}{bf}, \qquad \frac{c}{d} + \frac{e}{f} = \frac{cf + de}{df}.$$
交叉相乘：$(af + be)df \le (cf + de)bf \iff adf^2 + bedf \le cbf^2 + debf$。混合项 $bedf = debf$ 相消，得 $f^2(ad - bc) \le 0$，即 $ad \le bc$，成立。
**⑦ 与乘法相容。** 设 $a/b \le c/d$ 且 $0 \le e/f$（$f > 0$，故 $e \ge 0$）。则 $ae/(bf) \le ce/(df) \iff aedf \le cebf$。若 $e = 0$ 两边都是

> 续见 proofs/imp.rat-ordered-field.5.md
