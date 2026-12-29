# imp.soundness-first-order · implication · draft translation

def.provability + def.satisfaction + lem.assignment-coincidence + lem.semantic-substitution ⇒ thm.soundness-first-order

Induct on derivation length, checking axioms and rules individually

Induct on derivation length to prove that the formula on each line is true in every structure $\mathfrak A$ and assignment $s$ satisfying that line's dependencies. Renaming bound variables preserves truth by the substitution lemma, so treating renamed formulas alike does not affect the argument.

**Axioms.** A cited premise obviously meets the requirement. In a given structure and assignment, each propositional variable of a tautology takes the truth value of the formula substituted for it, so the substitution instance is true.

> continued in proofs/imp.soundness-first-order.en.2.md
