# 逐次消去最高次项并比较次数
`imp.division-algorithm` · 推出 · strong 边 · 根 `../`

`def.polynomial` 一元多项式 + `def.field` 域 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 + `thm.induction` 归纳原理与递推定义 + `thm.unit-leading-polynomial-division` 首项系数为单位的多项式带余除法 → `thm.division-algorithm` 带余除法

**唯一性。** 若 $qg+r=q'g+r'$，则 $(q-q')g=r'-r$。假设 $q\ne q'$，由乘积次数公式，左端非零且次数至少为 $n$。右端所有次数不低于 $n$ 的系数都为零，矛盾。故 $q=q'$，进而 $r=r'$。结合 $K[x]$ 是整环，这正给出以次数为 Euclid 函数的带余除法。

> 目标是商与低次余式的存在和唯一。存在性证明利用域中非零首项系数的逆 $b_n^{-1}$。唯一性证明用到整环上非零多项式乘积的次数可加性。
