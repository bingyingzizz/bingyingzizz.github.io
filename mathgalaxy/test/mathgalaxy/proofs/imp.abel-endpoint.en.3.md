# imp.abel-endpoint · implication · draft translation

$$f(x) = \sum_{n=0}^{\infty} a_n x^{n} = (1 - x)\sum_{n=0}^{\infty} s_n x^{n}$$

(Proof: substitute $a_n = s_n - s_{n-1}$, taking the partial sum before the first term to be zero. The sequence of partial sums is bounded by convergence, so after multiplication by the corresponding geometric weights, absolute convergence follows from comparison with a geometric series. Split into two series and shift the index of the second by one, obtaining $(1-x)\sum s_n x^n$.)
2. Since $\sum a_n = s$ converges, $\{s_n\}$ is bounded and $s_n \to s$. Rewrite the identity above as

> continued in proofs/imp.abel-endpoint.en.4.md
