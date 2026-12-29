# 从正次数分拆中找出一次因子
`imp.low-degree-root-test` · 推出 · strong 边 · 根 `../`

`thm.factor-theorem` 因式定理与根 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 → `prop.low-degree-root-test` 二、三次多项式的无根判据

若 $a\in K$ 是根，由因式定理 $f=(x-a)h$。乘积次数公式给出 $\deg h=\deg f-1\ge1$，故 $f$ 可约。

反过来，若 $f=gh$ 且两因子的次数均为正，由于次数之和至多为三，至少有一个是一次因子。写它为 $ux+v$，其中 $u\ne0$，则 $-v/u\in K$ 是 $f$ 的根。

> 二次或三次时，一次因子正好对应系数域中的一个根，任何正次数的非平凡分解都含一次因子。
