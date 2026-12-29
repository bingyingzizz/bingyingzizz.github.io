# 用分配律比较两个补元
`imp.boolean-algebra-laws` · 推出 · strong 边 · 根 `../`

`def.boolean-algebra` 布尔代数 → `prop.boolean-algebra-laws` 布尔代数的补元与 De Morgan 律

**3.** 由分配律，
$$(a\vee b)\wedge\bigl((\neg a)\wedge(\neg b)\bigr)=\bigl(a\wedge(\neg a)\wedge(\neg b)\bigr)\vee\bigl(b\wedge(\neg a)\wedge(\neg b)\bigr)=0.$$
由第一条，
$$(a\vee b)\vee\bigl((\neg a)\wedge(\neg b)\bigr)=\bigl(a\vee b\vee(\neg a)\bigr)\wedge\bigl(a\vee b\vee(\neg b)\bigr)=1.$$
所以 $(\neg a)\wedge(\neg b)$ 是 $a\vee b$ 的补元，第一式由唯一性成立。对 $\neg a,\neg b$ 用第一式，得 $\neg\bigl((\neg a)\vee(\neg b)\bigr)=a\wedge b$，两边再取补元即为第二式。

> 续见 proofs/imp.boolean-algebra-laws.3.md
