# imp.nat-order-arithmetic · implication · draft translation

**No zero divisors.** Suppose $m,n$ are both nonzero. By `prop.nat-well-order`, write $n=S(n')$. Then $mn=mn'+m$. By commutativity and part 1, $mn\ge m>0$, so $mn\ne0$.

**Multiplication.** Suppose $k\ne0$ and $m<n$. Choose $p\ne0$ such that $n=m+p$. Then $nk=mk+pk$, and by part 3, $pk\ne0$. Part 1 now gives $mk<nk$. Conversely, suppose $mk<nk$. If $n\le m$, then $nk\le mk$, a contradiction; hence $m<n$. If $mk=nk$, neither $m<n$ nor $n<m$ holds, so $m=n$. ∎

[Chinese original](./imp.nat-order-arithmetic.md)
