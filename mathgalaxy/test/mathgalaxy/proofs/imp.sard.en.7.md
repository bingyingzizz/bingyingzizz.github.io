# imp.sard · implication · draft translation

**Final stratum.** Subdivide any compact cube in $U$ into small cubes of side $r$. If a small cube contains $x\in C_k$, use `prop.taylor-peano-multi` to expand uniformly to order $k$ on the compact cube. Since $x\in C_k$, all nonconstant terms vanish; increments within the small cube have norm at most $\sqrt n r$, so the remainder is uniformly $o(r^k)$. Thus the image of the small cube lies in a ball centered at $f(x)$ of radius $\varepsilon(r)r^k$, where $\varepsilon(r)\to0$ independently of the small cube. There are at most $O(r^{-n})$ small cubes, giving an outer measure bound $O(\varepsilon(r)^m r^{km-n})$. If $n\ge m$, then $km-n=(m-1)(n-m)\ge0$; if $n<m$, then $k=1$ and also $km>n$. Thus the outer measure tends to zero, including the

> continued in proofs/imp.sard.en.8.md
