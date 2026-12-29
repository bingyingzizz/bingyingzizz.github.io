# 非负余数的集合非空，取最小元；唯一性由 $|r-r'|<|b|$
`dep.intdiv-wellorder` · 推出 · strong 边 · 根 `../`

`thm.int-ring` ℤ 是交换整环 + `prop.nat-well-order` 自然数的良序性 → `thm.int-division` 整数的带余除法

**存在性。** 先设 $b>0$。令 $S=\{a-qb:q\in\mathbb{Z},\ a-qb\ge0\}$。取 $q=-|a|$：$a-qb=a+|a|b\ge a+|a|\ge0$（$b\ge1$），故 $S\ne\emptyset$，它是 $\mathbb{N}$ 的非空子集。由 `prop.nat-well-order`，$S$ 有最小元。取 $r=\min S$，$r=a-qb$。若 $r\ge b$，则 $r-b=a-(q+1)b\ge0$ 且更小，与最小性矛盾；故 $0\le r<b$。$b<0$ 时对 $|b|$ 得 $a=q'|b|+r$，取 $q=-q'$。

**唯一性。** 若 $a=qb+r=q'b+r'$，$0\le r,r'<|b|$，则 $(q-q')b=r'-r$，而 $|r'-r|<|b|$，所以 $|q-q'|\,|b|<|b|$，$q=q'$，$r=r'$。$\blacksquare$

> 由自然数的良序性选取最小的非负候选余数。
