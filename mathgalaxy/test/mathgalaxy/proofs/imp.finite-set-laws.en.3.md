# imp.finite-set-laws · implication · draft translation

**A surjection is injective.** Let $f:n\to n$ be surjective and define $s(k)$ by taking the least index satisfying $f(i)=k$, denoted $i$. Then $f\circ s=\operatorname{id}$, so $s$ is injective. By the preceding implication $s$ is bijective, hence $f=s^{-1}$ is bijective.

**Proper subsets and number of elements.** Suppose a finite set $X$ has a proper subset $Y$ and a bijection $X\to Y$. As a self-map of $X$ it is injective but not surjective, contradicting assertion 1. If a finite set is equinumerous with both natural numbers $m\ne n$, by the strict well-order on the natural numbers assume without loss that $m\in n$. Then $m$ is a proper subset of $n$, and $m$ and $n$ are equinumerous, contradicting assertion 2.

> continued in proofs/imp.finite-set-laws.en.4.md
