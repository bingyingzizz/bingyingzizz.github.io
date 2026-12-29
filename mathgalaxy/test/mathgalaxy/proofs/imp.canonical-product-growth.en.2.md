# imp.canonical-product-growth · implication · draft translation

Set $r=|w|$. When $r\le1$, by `prop.elementary-factor-estimate`,
$$\log^+|E_p(w)|\le\log(1+r^{p+1})\le r^{p+1}\le r^s.$$
When $r\ge1$, by `def.elementary-factor`,
$$\log^+|E_p(w)|\le\log(1+r)+\sum_{j=1}^p r^j/j.$$
where $\log(1+r)\le\log 2+(r^s-1)/s$, since for $t\ge1$ one has $1/t\le t^{s-1}$. In the sum, $j\le p<s$, so each term is at most $r^s/j$. This includes the empty sum for $p=0$. Apply the bound to $w=z/a_n$, using $\log^+|uv|\le\log^+|u|+\log^+|v|$ to sum over finite partial products before taking the limit.

[Chinese original](./imp.canonical-product-growth.md)
