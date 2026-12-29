# imp.independence-finite-character · implication · draft translation

prop.finite-character-union + def.linear-independence ⇒ prop.independence-finite-character

Test linear relations on finite supports

Every subset of a linearly independent set is linearly independent, since any linear relation on the subset is also a relation on the original set. Conversely, suppose every finite subset of $A$ belongs to $\mathcal I(G)$. Considering singletons first gives $A\subseteq G$. Any linear relation involves only finitely many vectors, and all its coefficients vanish by linear independence of that finite subset. Thus $A\in\mathcal I(G)$. The empty set is linearly independent, so this family is nonempty. By `prop.finite-character-union` it is closed under unions of chains.

> continued in proofs/imp.independence-finite-character.en.2.md
