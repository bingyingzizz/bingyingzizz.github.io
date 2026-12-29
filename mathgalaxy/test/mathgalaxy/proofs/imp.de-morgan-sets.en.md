# imp.de-morgan-sets · implication · draft translation

def.diff-complement + def.union-inter + ax.ext ⇒ prop.de-morgan-sets

Move negation inside the existential and universal quantifiers respectively

First suppose $I\ne\emptyset$. All four sets are subsets of $X$, so it suffices to compare membership on both sides for each $x\in X$.

A point $x$ does not belong to the union if and only if there is no $i\in I$ satisfying $x\in A_i$, that is, for every $i\in I$, $x\in A_i^c$. This is precisely membership of $x$ in the intersection of the complements.

> continued in proofs/imp.de-morgan-sets.en.2.md
