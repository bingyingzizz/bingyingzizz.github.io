# imp.finite-set-laws · implication · draft translation

**Subsets and images.** Induct on $n$ to show every subset of $n$ is finite. When $n=0$ the only subset is the empty set. Suppose $A\subseteq n+1$. If $n\notin A$, then $A\subseteq n$ and by induction $A$ is finite. If $n\in A$, then $A\setminus\{n\}$ is equinumerous with a natural number $k$. Matching $n$ with $k$ gives a bijection between $A$ and $k+1$. Transporting along bijections shows that subsets of general finite sets are finite. Hence every set injecting into a finite set is finite. Suppose $g:X\to Y$ and choose a bijection $u:n\to X$. Send $y\in g(X)$ to the least index satisfying $g(u(i))=y$, denoted $i$, obtaining an injection $g(X)\to n$, so $g(X)$ is finite.

> continued in proofs/imp.finite-set-laws.en.5.md
