# imp.nt-wilson · implication · draft translation

**Contrapositive of the converse: composite $n$ does not satisfy the congruence.** Let $n\ge2$ be composite. We must show $(n-1)!\not\equiv-1\pmod n$.
- For $n=4$: $3!=6\equiv2\not\equiv3$.
- If $n>4$ and $n=ab$, with $1<a<b<n$, then $a,b$ are two different factors in $1,\ldots,n-1$, so $ab=n\mid(n-1)!$.
- If $n>4$ and the two factors in every nontrivial positive factorization are equal, then $n=p^2$ and $p$ is prime: a composite square root would have a proper factor yielding unequal factors. Since $n=4$ was handled already, $p\ge3$: $p<2p\le p^2-1$ ($p\ge3$). Thus $p$ and $2p$ are two different factors in $1,\ldots,n-1$, so $2p^2\mid(n-1)!$, and hence $n\mid(n-1)!$.

> continued in proofs/imp.nt-wilson.en.4.md
