# imp.henkin-completeness · implication · draft translation

If $\forall x\,\psi'\in T$, the first quantifier axiom gives every $\psi'[r/x]$ in $T$. If $\forall x\,\psi'\notin T$ then $\exists x\,\neg\psi'\in T$. Otherwise $\forall x\,\neg\neg\psi'\in T$; instantiate it, eliminate double negation and generalize to get $\forall x\,\psi'$ (all premises are sentences, so generalization is legitimate), contradicting the assumption. The witness sentence gives a fresh constant $c$ with $\neg\psi'[c/x]\in T$, so $\psi'[c/x]\notin T$. This proves the universal case.

Take $\varphi$ to be a sentence in $T$ to see $\mathfrak M$ is a model of $T$ and hence of $T_0$.

> continued in proofs/imp.henkin-completeness.en.15.md
