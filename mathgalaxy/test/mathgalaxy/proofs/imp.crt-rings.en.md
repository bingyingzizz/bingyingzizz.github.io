# imp.crt-rings · implication · draft translation

prop.comaximal-unit + prop.quotient-ring-construction ⇒ thm.crt-rings

Direct construction of the coordinate idempotents

Let $J=\bigcap_{i=1}^k I_i$. If some $I_i= A$, removing those components leaves the intersection unchanged and removes only zero-ring factors from the product. If all ideals are the entire ring, both sides are zero rings and the result holds. Reindex the remaining proper ideals, so $J$ is proper. By `prop.quotient-ring-construction`, the coordinatewise residue class map $A/J\to\prod_i A/I_i$ is well-defined and preserves addition, multiplication and the identity. Two elements have equal coordinates exactly when the difference of their representatives belongs to each $I_i$, i.e. belongs to $J$, so the map is injective.

> continued in proofs/imp.crt-rings.en.2.md
