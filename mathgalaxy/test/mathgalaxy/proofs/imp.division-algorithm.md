# 逐次消去最高次项并比较次数
`imp.division-algorithm` · 推出 · strong 边 · 根 `../`

`def.polynomial` 一元多项式 + `def.field` 域 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 + `thm.induction` 归纳原理与递推定义 → `thm.division-algorithm` 带余除法

**存在性。** 令 $n=\deg g$。若 $f=0$，取 $q=r=0$。对非零 $f$ 的次数作强归纳，即对次数上界应用归纳原理。若 $\deg f<\deg g$，取 $q=0$、$r=f$。否则记 $m=\deg f$，两者的首项系数分别为 $a_m,b_n$。因 $K$ 是域且 $b_n\ne0$，可以令
$$c=a_m b_n^{-1},\qquad f_1=f-cx^{m-n}g.$$
右侧两项的最高次项抵消。若 $f_1=0$，取 $q=cx^{m-n}$、$r=0$ 即可，这也涵盖两个非零常数相除的情形。否则 $\deg f_1<m$，归纳给出 $f_1=q_1g+r$，其中 $r=0$ 或 $\deg r<n$。于是 $f=(cx^{m-n}+q_1)g+r$。

> 续见 proofs/imp.division-algorithm.2.md
