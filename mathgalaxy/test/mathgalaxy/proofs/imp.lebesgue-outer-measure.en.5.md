# imp.lebesgue-outer-measure · implication · draft translation

**The completion lies in the measurable family.** Let $\mathcal M^*$ denote all $m^*$-measurable sets. By the extension theorem, $m^*|_{\mathcal M^*}$ is a complete measure extending $m$. By assertion 4 of `thm.completion`, $\mathcal L\subseteq\mathcal M^*$ and $m^*|_{\mathcal L}=\bar m$.

**Approximation from outside.** Suppose $m^*(A)<\infty$. For each $k\ge1$ choose a countable open-interval cover of $A$ with total length less than $m^*(A)+1/k$ and denote its union by $U_k$. Set $G=\bigcap_kU_k$; then $G$ is a Borel set containing $A$. By subadditivity $m(G)\le m(U_k)<m^*(A)+1/k$ for each $k$; monotonicity gives $m(G)=m^*(A)$.

> continued in proofs/imp.lebesgue-outer-measure.en.6.md
