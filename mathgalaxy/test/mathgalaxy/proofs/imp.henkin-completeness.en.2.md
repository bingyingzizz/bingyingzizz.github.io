# imp.henkin-completeness · implication · draft translation

**Reduce to sentences.** Let $\Gamma$ be a consistent set of formulas in language $\mathcal L$. Assign to each variable $x$ a distinct fresh constant $c_x$ and replace free occurrences of $x$ in $\Gamma$ by its constant, obtaining the sentence set $\Gamma^c$. By `lem.constants-to-variables`, $\Gamma^c$ is consistent in the expanded language. Given a model of $\Gamma^c$ assign each variable $x$ the interpretation of $c_x$. A closed term is always free for substitution. Apply the substitution lemma to the finitely many free variables of each formula one by one to see this assignment satisfies every formula of $\Gamma$. Thus it suffices to prove every consistent sentence set has a model.

> continued in proofs/imp.henkin-completeness.en.3.md
