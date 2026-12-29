# imp.henkin-completeness · implication · draft translation

**Adjoin witnesses.** Start with the consistent sentence set $T_0$. In each round consider every existential sentence of the current language not yet processed. For every such sentence $\chi=\exists x\,\theta$ choose a fresh constant $c_\chi$, different $\chi$ receiving different constants, and adjoin the sentence
$$\chi\to\theta[c_\chi/x].$$
Here the entire symbol string $\chi$ is used as a subscript. By unique readability, $\chi$ determines the variable $x$ and formula $\theta$. Even two existential sentences differing only by bound-variable renaming get separate constants.

> continued in proofs/imp.henkin-completeness.en.4.md
