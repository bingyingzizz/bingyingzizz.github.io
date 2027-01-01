# imp.nat-arith-laws · implication · draft translation

Distributivity and associativity of multiplication are proved in turn by induction on $k$; the zero cases reduce to $mn=mn$ and $0=0$, respectively. The successor step of distributivity is $m(n+S(k))=m(n+k)+m=(mn+mk)+m=mn+mS(k)$, and the other side follows by commutativity. The successor step of associativity is $(mn)S(k)=(mn)k+mn=m(nk)+mn=m(nk+n)=m(nS(k))$.

**⑥ Cancellation** (induction on $k$): $k = 0$ is trivial; if $m + S(k) = n + S(k)$, then $S(m+k) = S(n+k)$, injectivity of $S$ gives $m + k = n + k$, and then the induction hypothesis applies. ∎

[Chinese original](./imp.nat-arith-laws.md)
