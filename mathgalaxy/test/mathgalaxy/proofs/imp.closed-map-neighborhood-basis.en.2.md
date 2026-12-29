# imp.closed-map-neighborhood-basis · implication · draft translation

By `def.continuous-map`, the preimage of every open neighborhood of $A$ is an open neighborhood of $\pi^{-1}(A)$, so preimages of general neighborhoods are still neighborhoods. Conversely, given any neighborhood of $\pi^{-1}(A)$, take an open neighborhood $V$ contained in it. Put
$$U := X \setminus \pi(Y \setminus V).$$
By `def.closed-set`, $Y\setminus V$ is closed. Closedness of $\pi$ means that $\pi(Y\setminus V)$ is closed, so $U$ is open. Verify each claim:
- **$A \subseteq U$**: if $a \in A$, then $\pi^{-1}(a) \subseteq \pi^{-1}(A) \subseteq V$, so $\pi^{-1}(a) \cap (Y\setminus V) = \emptyset$, i.e. $a \notin \pi(Y\setminus V)$, and hence $a \in U$;

> continued in proofs/imp.closed-map-neighborhood-basis.en.3.md
