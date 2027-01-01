# 用单位首项逐级消去并比较最高次系数
`imp.unit-leading-polynomial-division` · 推出 · strong 边 · 根 `../`

`def.polynomial` 一元多项式 + `def.polynomial-ring-over-ring` 交换环上的多项式环 + `def.ring-unit` 环的可逆元 + `thm.induction` 归纳原理与递推定义 → `thm.unit-leading-polynomial-division` 首项系数为单位的多项式带余除法

**唯一性。** 若 $qg+r=q'g+r'$，则 $(q-q')g=r'-r$。如果 $h=q-q'\ne0$，令 $u$ 为 $h$ 的首项系数，$k=\deg h$。乘积在 $k+n$ 次的唯一贡献是 $ub$，它非零，因为 $b$ 是单位且 $u\ne0$。所以即使 $R$ 有零因子，仍有 $\deg(hg)=k+n\ge n$。右端 $r'-r$ 的所有次数至少为 $n$ 的系数均为零，矛盾。故 $q=q'$，继而 $r=r'$。

> 设 $R$ 为非零交换含幺环，$f,g\in R[x]$，且 $g\ne0$ 的首项系数 $b\in R^\times$ 是单位。则存在唯一的 $q,r\in R[x]$，满足
$$f=qg+r,\qquad r=0\ \text{或}\ (r\ne0\ \text{且}\ \deg r<\deg g).$$
特别地，任何首一多项式都可作除式。
