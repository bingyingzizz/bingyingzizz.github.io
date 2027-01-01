# imp.nat-order-arithmetic · implication · draft translation

**No zero divisors.** Assume $m,n$ are both nonzero. By `prop.nat-well-order` write $n=S(n')$; then $mn=mn'+m$. Using commutativity and assertion 1 gives $mn\ge m>0$, so $mn\ne0$.

**Multiplication.** Suppose $k\ne0$ and $m<n$. Choose $p\ne0$ with $n=m+p$. Then $nk=mk+pk$; assertion 3 gives $pk\ne0$ and assertion 1 yields $mk<nk$. Conversely suppose $mk<nk$. If $n\le m$, then $nk\le mk$, a contradiction. Thus $m<n$. If $mk=nk$, neither $m<n$ nor $n<m$ can hold, so $m=n$. ∎

[Chinese original](./imp.nat-order-arithmetic.md)
