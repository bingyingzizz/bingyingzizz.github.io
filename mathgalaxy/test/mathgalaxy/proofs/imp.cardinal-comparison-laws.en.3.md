# imp.cardinal-comparison-laws · implication · draft translation

**Assertion 4.** Since $\#A=\#A$, $\#A<\#A$ fails. Suppose $\#A\le\#B<\#C$; by transitivity $\#A\le\#C$. If $\#A=\#C$, then $\#C\le\#B$, which together with $\#B\le\#C$ gives $\#B=\#C$ by assertion 3, a contradiction. If $\#A<\#B\le\#C$, similarly $\#A\le\#C$. If $\#A=\#C$, then $\#B\le\#A$ together with $\#A\le\#B$ gives $\#A=\#B$, a contradiction.

**Assertion 5.** Let $f:A\to B$ be an injection. By `prop.image-preimage-laws`, every $S\subseteq A$ satisfies $f^{-1}(f(S))=S$, so $S\mapsto f(S)$ is an injection from $\mathcal P(A)$ to $\mathcal P(B)$. ∎

[Chinese original](./imp.cardinal-comparison-laws.md)
