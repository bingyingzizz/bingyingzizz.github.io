# imp.soundness-first-order · implication · draft translation

Formula $t=t$ is clearly true. If $u=t$ is true under $s$, denote the common value of the two terms by $b$. By the substitution lemma, the truth values of $\psi[u/x]$ and $\psi[t/x]$ under $s$ both equal the truth value of $\psi$ under $s[x\mapsto b]$, so the equality substitution axiom holds.

**Rules.** Suppose a line comes from $\psi$ and $\psi\to\theta$ by modus ponens. A structure and assignment satisfying all its dependencies satisfy the dependencies of each preceding line. By induction both are true, so $\theta$ is true.

> continued in proofs/imp.soundness-first-order.en.4.md
