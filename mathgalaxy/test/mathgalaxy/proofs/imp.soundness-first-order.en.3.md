# imp.soundness-first-order · implication · draft translation

For the second quantifier axiom, suppose $\forall x(\psi\to\theta)$ and $\psi$ are true under $s$ and $x$ does not occur free in $\psi$. Take any $a\in A$. Since coincidence of assignments on free variables preserves truth values, $\psi$ is still true under $s[x\mapsto a]$, so $\theta$ is true under this assignment. As $a$ is arbitrary, $\forall x\,\theta$ is true under $s$.

The formula $t=t$ is obviously true. If $u=t$ is true under $s$, let $b$ be the common value of the two terms. By the substitution lemma, the truth values of $\psi[u/x]$ and $\psi[t/x]$ under $s$ both equal the truth value of $\psi$ under $s[x\mapsto b]$, so the equality substitution axiom holds.

> continued in proofs/imp.soundness-first-order.en.4.md
