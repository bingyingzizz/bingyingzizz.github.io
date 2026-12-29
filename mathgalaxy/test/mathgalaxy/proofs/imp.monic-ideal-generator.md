# 对最低次的首一多项式作带余除法
`imp.monic-ideal-generator` · 推出 · strong 边 · 根 `../`

`thm.division-algorithm` 带余除法 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 + `def.ideal` 理想 → `prop.monic-ideal-generator` 多项式理想的唯一首一生成元

在 $I$ 中取次数最小的非零多项式，乘以首项系数的逆得到首一多项式 $m$，它仍属于 $I$。对任意 $f\in I$ 作带余除法，写成 $f=qm+r$，余式为零或次数小于 $\deg m$。因 $I$ 是理想，$r=f-qm\in I$，由次数最小性只能有 $r=0$。故 $I=(m)$。

若另一个首一多项式也生成 $I$，它与 $m$ 互相整除，由 `prop.polynomial-ring-domain` 的乘积次数公式，二者次数相同，商为非零常数。比较首项得商为一。任何同次数的首一元素也由同样的比较等于 $m$。

> 要证非零理想有唯一首一生成元。最小次数使余式只能是零，首一条件又消除了相差非零常数的歧义。
