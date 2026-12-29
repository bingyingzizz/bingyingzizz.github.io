# imp.mangoldt-divisor-sum · implication · draft translation

def.von-mangoldt + def.prime-counting + thm.fundamental-arithmetic ⇒ prop.mangoldt-divisor-sum

Count prime powers, then interchange the two finite sums

If $p^e$ is the exact power dividing $n$ for a prime $p$, then $p,p^2,\ldots,p^e$ contribute a total of $e\log p$. By the fundamental theorem of arithmetic, summing over the prime factors of $n$ gives $\log n$; for $n=1$ both sides vanish. Summing the first identity from $1$ to $n$ gives $\sum_{dj\le n}\Lambda(d)$. Fixing $d$ first gives $\lfloor n/d\rfloor$ choices of $j$; fixing $j$ first gives the inner sum $\sum_{d\le n/j}\Lambda(d)=\psi(n/j)$.

[Chinese original](./imp.mangoldt-divisor-sum.md)
