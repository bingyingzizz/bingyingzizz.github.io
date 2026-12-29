# imp.simplex-factorization · implication · draft translation

**Surjective part.** Induct on $m-r$. If $m=r$, then $p$ is an order-preserving bijection from a finite linear order to itself, hence the identity. If $m>r$, then $p$ is not injective. Choose $x<x'$ such that $p(x)=p(x')$; order preservation gives $p(x)=p(x+1)$, and write $i=x$. Thus $p$ takes the same value at $i,i+1$ and can be written as $p=p_1\sigma^i$, where $p_1=p\delta^{i+1}:[m-1]\to[r]$ is still an order-preserving surjection. By induction, $p_1$ is a composite of $m-1-r$ degeneracy maps.

> continued in proofs/imp.simplex-factorization.en.4.md
