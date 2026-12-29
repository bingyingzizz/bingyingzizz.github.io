# imp.semantic-substitution · implication · draft translation

**Renaming bound variables.** If $z=y$ the formula has not changed. Suppose $z\ne y$. Since $z$ does not occur in $\psi$, it is free for $y$ in $\psi$. For each $a\in A$ apply the proved equivalence under assignment $s[z\mapsto a]$. Formula $\psi[z/y]$ is true under this assignment iff $\psi$ holds under $s[z\mapsto a][y\mapsto a]$. Since $z$ does not occur freely in $\psi$, this is equivalent to $\psi$ being true under $s[y\mapsto a]$. Quantifying over all $a$ shows that $\forall z\,\psi[z/y]$ and $\forall y\,\psi$ have equal truth values.

> continued in proofs/imp.semantic-substitution.en.5.md
