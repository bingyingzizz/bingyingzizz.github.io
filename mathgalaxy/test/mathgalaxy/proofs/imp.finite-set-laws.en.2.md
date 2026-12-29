# imp.finite-set-laws · implication · draft translation

**An injection is surjective.** Induct on $n$ to show every injection $f:n\to n$ is surjective. When $n=0$, the only map is the empty map and is surjective. Assume the conclusion for $n$ and take an injection $f:n+1\to n+1$. Let $\tau$ be the bijection of $n+1$ interchanging $f(n)$ and $n$ and fixing all other elements; if $f(n)=n$ use the identity map. Then $h=\tau\circ f$ is injective with $h(n)=n$, so $h$ injects the subset $n$ into $n$. By induction its restriction attains every element of $n$, hence $h$ and $f=\tau^{-1}\circ h$ are surjective.

> continued in proofs/imp.finite-set-laws.en.3.md
