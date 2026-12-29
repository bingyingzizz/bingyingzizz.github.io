# def-link.recursion-wellordering · implication (derived) · reviewed translation

**Claim.** There exists $\alpha_{0} < \kappa$ with $X \setminus f[\alpha_{0}] = \emptyset$. Otherwise for every $\alpha < \kappa$ we would have $f(\alpha) = c(X\setminus f[\alpha]) \in X \setminus f[\alpha]$. Hence $\beta < \alpha \implies f(\alpha) \ne f(\beta)$, so $f : \kappa \to X$ would be injective, contradicting the fact that $\kappa$ does not inject into $X$.

Take the least such $\alpha_{0}$. Then $f\upharpoonright\alpha_{0} : \alpha_{0} \to X$ is injective by the same argument and surjective by $f[\alpha_{0}] = X$, hence bijective. Transport the well-order of $\alpha_{0}$ along $f$ to $X$ to obtain a well-order of $X$. ∎

> continued in proofs/def-link.recursion-wellordering.en.4.md
