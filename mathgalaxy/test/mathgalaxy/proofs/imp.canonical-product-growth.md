# 分别估计单位圆内外的因子
`imp.canonical-product-growth` · 推出 · strong 边 · 根 `../`

`def.elementary-factor` Weierstrass 初等因子 + `lem.canonical-product` 初等因子乘积的收敛与零点 + `prop.elementary-factor-estimate` Weierstrass 初等因子估计 → `prop.canonical-product-growth` 固定次数的典范乘积增长估计

只有有限个 $|a_n|<1$，其余有 $|a_n|^{-p-1}\le |a_n|^{-s}$，故 `lem.canonical-product` 适用。

令 $r=|w|$。当 $r\le1$，由 `prop.elementary-factor-estimate`，
$$\log^+|E_p(w)|\le\log(1+r^{p+1})\le r^{p+1}\le r^s.$$
当 $r\ge1$，由 `def.elementary-factor`，
$$\log^+|E_p(w)|\le\log(1+r)+\sum_{j=1}^p r^j/j.$$
其中 $\log(1+r)\le\log 2+(r^s-1)/s$，因为对 $t\ge1$ 有 $1/t\le t^{s-1}$。和式中 $j\le p<s$，所以每一项至多为 $r^s/j$。这也包括 $p=0$ 的空和。将界用于 $w=z/a_n$，利用 $\log^+|uv|\le\log^+|u|+\log^+|v|$ 先对有限部分积求和，再取极限。
