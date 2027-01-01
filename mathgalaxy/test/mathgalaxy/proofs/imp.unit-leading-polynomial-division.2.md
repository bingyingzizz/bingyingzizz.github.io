# 用单位首项逐级消去并比较最高次系数
`imp.unit-leading-polynomial-division` · 推出 · strong 边 · 根 `../`

`def.polynomial` 一元多项式 + `def.polynomial-ring-over-ring` 交换环上的多项式环 + `def.ring-unit` 环的可逆元 + `thm.induction` 归纳原理与递推定义 → `thm.unit-leading-polynomial-division` 首项系数为单位的多项式带余除法

**存在性。** 若 $f=0$，取 $q=r=0$；若 $0\ne f$ 且 $\deg f<n$，取 $q=0,r=f$。否则设 $m=\deg f\ge n$，$a$ 为 $f$ 的首项系数。因 $b$ 是单位，可取 $c=ab^{-1}$，令
$$f_1=f-cx^{m-n}g.$$
减掉的多项式不含高于 $m$ 次的项，而其 $m$ 次系数为 $cb=a$，故 $f_1=0$ 或 $\deg f_1<m$。对非零多项式次数归纳，或重复消去直至余式为零或次数低于 $n$，便得到所求。

> 续见 proofs/imp.unit-leading-polynomial-division.3.md
