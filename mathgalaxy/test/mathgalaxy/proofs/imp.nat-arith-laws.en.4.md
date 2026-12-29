# imp.nat-arith-laws · implication · draft translation

Next prove distributivity and then associativity of multiplication by induction on $k$. The base cases reduce to $mn=mn$ and $0=0$, respectively. For distributivity the successor step is $m(n+S(k))=m(n+k)+m=(mn+mk)+m=mn+mS(k)$; the other distributive law follows by commutativity. For associativity the successor step is $(mn)S(k)=(mn)k+mn=m(nk)+mn=m(nk+n)=m(nS(k))$.

**⑥ Cancellation** (induction on $k$). The case $k = 0$ is immediate. If $m + S(k) = n + S(k)$, then $S(m+k) = S(n+k)$; injectivity of $S$ gives $m + k = n + k$, and the induction hypothesis applies. ∎

[Chinese original](./imp.nat-arith-laws.md)
