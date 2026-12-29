# imp.nat-order-arithmetic · implication · draft translation

Conversely, induction on $p$ gives $m\le m+p$ since $m+S(p)=S(m+p)>m+p$. If $m+p=m+p'$, then by commutativity and cancellation $p=p'$, so the difference is unique. If $m=n$, the difference is $0$; conversely, if the difference is $0$, we have $m=n$. Thus $m<n$ corresponds precisely to $p\ne0$.

**Addition.** Suppose $m<n$ and choose $p\ne0$ such that $n=m+p$. Then $n+k=(m+k)+p$ and part 1 gives $m+k<n+k$. Conversely, suppose $m+k<n+k$. If $n\le m$, the same argument gives $n+k\le m+k$, a contradiction. Since the order on $\omega$ is total, $m<n$.

> continued in proofs/imp.nat-order-arithmetic.en.3.md
