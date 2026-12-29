# 商构造 + $\mathbb{Z}$ 是整环 $\implies$ $\mathbb{Q}$ 是有序域
`imp.rat-ordered-field` · 推出 · strong 边 · 根 `../`

`def.rat` 有理数 ℚ + `thm.int-ring` ℤ 是交换整环 → `thm.rat-ordered-field` ℚ 是有序域

先核对分数关系的传递性。若 $ad=bc$ 且 $cf=de$，则 $adf=bcf=bde$，由 $d\ne0$ 和整数环无零因子可消去 $d$ 得 $af=be$。自反性和对称性直接成立。分子与分母同时变号不改变等价类，所以比较大小时均取正分母。
**① 运算良定义。** 加法和乘法都取两个原分母的积为分母，由整数环无零因子知这个积仍非零。设 $a/b = a'/b'$、$c/d = c'/d'$，即 $ab' = a'b$、$cd' = c'd$（分母非零）。

加法：第一式乘 $dd'$、第二式乘 $bb'$ 后相加，得 $(ad + bc)b'd' = (a'd' + b'c')bd$。

乘法：两式相乘，得 $(ac)(b'd') = (a'c')(bd)$。
**② 域公理。** 结合、交换、分配逐项搬到代表元，全部化成 $\mathbb{Z}$ 的环公理（`thm.int-ring`）。

> 续见 proofs/imp.rat-ordered-field.2.md
