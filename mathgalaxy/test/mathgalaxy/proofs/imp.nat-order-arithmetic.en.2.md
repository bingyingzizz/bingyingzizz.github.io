# imp.nat-order-arithmetic · implication · draft translation

Conversely induction on $p$ yields $m\le m+p$, since $m+S(p)=S(m+p)>m+p$. If $m+p=m+p'$, commutativity and the cancellation law give $p=p'$, proving uniqueness of the difference. When $m=n$ the difference is $0$; if the difference is $0$ then $m=n$. Hence $m<n$ corresponds exactly to $p\ne0$.

**Addition.** Assume $m<n$ and take $p\ne0$ with $n=m+p$. Then $n+k=(m+k)+p$, giving $m+k<n+k$ by assertion 1. Conversely suppose $m+k<n+k$. If $n\le m$, the same reasoning gives $n+k\le m+k$, a contradiction. The order on $\omega$ is total, hence $m<n$.

> continued in proofs/imp.nat-order-arithmetic.en.3.md
