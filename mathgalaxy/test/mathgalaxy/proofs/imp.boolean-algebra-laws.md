# 用分配律比较两个补元
`imp.boolean-algebra-laws` · 推出 · strong 边 · 根 `../`

`def.boolean-algebra` 布尔代数 → `prop.boolean-algebra-laws` 布尔代数的补元与 De Morgan 律

**1.** 由 $\le$ 的定义，$(a\vee b)\wedge a=a$，且 $a\vee(a\wedge c)=a$。用两次分配律，
$$(a\vee b)\wedge(a\vee c)=\bigl((a\vee b)\wedge a\bigr)\vee\bigl((a\vee b)\wedge c\bigr)=a\vee(a\wedge c)\vee(b\wedge c)=a\vee(b\wedge c).$$

**2.** 设 $b,c$ 都是 $a$ 的补元。则
$$b=b\wedge(a\vee c)=(b\wedge a)\vee(b\wedge c)=b\wedge c,$$
故 $b\le c$。对称地 $c\le b$，所以 $b=c$。补元的两个条件对 $a$ 与 $\neg a$ 对称，所以 $a$ 是 $\neg a$ 的补元，由唯一性 $\neg(\neg a)=a$。

> 续见 proofs/imp.boolean-algebra-laws.2.md
