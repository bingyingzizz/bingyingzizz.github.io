# imp.henkin-completeness · implication · draft translation

**Truth lemma.** Let $\tau$ assign each variable a closed term. Write $u^\tau$ and $\varphi^\tau$ for the respective results of replacing variables in $u$ and free variables $x$ in $\varphi$ by $\tau(x)$, and $[\tau]$ for the assignment sending $x$ to the class of $\tau(x)$. Induction on terms shows that the value of $u$ under $[\tau]$ is the class of $u^\tau$. By structural induction on formulas prove for every $\tau$,
$$\mathfrak M\models\varphi[[\tau]]\iff\varphi^\tau\in T.$$
Equality atoms follow because two classes in $M$ agree iff the representative terms are equivalent, and relational atoms follow from the relation interpretations. Negation follows because $T$ contains exactly one of a sente

> continued in proofs/imp.henkin-completeness.en.12.md
