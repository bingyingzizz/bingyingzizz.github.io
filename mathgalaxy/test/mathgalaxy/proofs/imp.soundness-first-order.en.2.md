# imp.soundness-first-order · implication · draft translation

**Axioms.** A line citing a premise obviously meets the requirement. In a given structure under a given assignment, each propositional variable of a propositional tautology receives the truth value of the formula substituted for it, so every substitution instance of a tautology is true.

If $\forall x\,\psi$ is true under $s$, then $\psi$ is true under $s[x\mapsto t^{\mathfrak A}[s]]$. By the substitution lemma, $\psi[t/x]$ is true under $s$, so the first quantifier axiom holds.

> continued in proofs/imp.soundness-first-order.en.3.md
