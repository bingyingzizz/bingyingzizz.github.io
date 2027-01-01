# imp.soundness-first-order · implication · draft translation

def.provability + def.satisfaction + lem.assignment-coincidence + lem.semantic-substitution ⇒ thm.soundness-first-order

Induct on derivation length, checking axioms and rules individually

By induction on the lines of the derivation, we prove that the formula on each line is true in every structure $\mathfrak A$ under every assignment $s$ satisfying the premises that line depends on. Renaming bound variables does not affect truth values (see the substitution lemma), so regarding a renamed formula as the same formula does not affect the argument.

> continued in proofs/imp.soundness-first-order.en.2.md
