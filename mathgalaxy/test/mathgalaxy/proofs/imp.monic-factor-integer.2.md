# 通分后模素数约化
`imp.monic-factor-integer` · 推出 · strong 边 · 根 `../`

`prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 + `thm.fundamental-arithmetic` 算术基本定理 + `prop.zmodn-field` 剩余类环的域判据 → `lem.monic-factor-integer` 整系数首一多项式的有理首一因子是整系数的

现有 $abf=(ag)(bh)$。若 $ab>1$，由算术基本定理可取素数 $p\mid ab$，把系数模 $p$ 约化。左边为零；右边是 $\mathbb F_p[x]$ 中两个非零多项式之积，而域上的多项式环没有零因子（`prop.polynomial-ring-domain`），积非零，矛盾。故 $a=b=1$。∎

> 要证有理首一因子都已有整系数。若有不可消去的素分母，模该素数会与多项式环无零因子矛盾。
