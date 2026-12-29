# imp.soundness-first-order · implication · draft translation

If $\forall x\,\psi$ is true under $s$, then $\psi$ is true under $s[x\mapsto t^{\mathfrak A}[s]]$. By the substitution lemma $\psi[t/x]$ is true under $s$, proving the first quantifier axiom.

For the second quantifier axiom, let $\forall x(\psi\to\theta)$ and $\psi$ be true under $s$, and let $x$ not occur freely in $\psi$. Choose arbitrary $a\in A$. By assignment coincidence on free variables $\psi$ remains true under $s[x\mapsto a]$, so $\theta$ is true under the same assignment. Since $a$ is arbitrary, $\forall x\,\theta$ is true under $s$.

> continued in proofs/imp.soundness-first-order.en.3.md
