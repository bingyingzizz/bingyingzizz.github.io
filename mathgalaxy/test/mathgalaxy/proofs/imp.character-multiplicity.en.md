# imp.character-multiplicity · implication · draft translation

thm.character-orthogonality + prop.character-operations + def.character-inner-product + def.characteristic ⇒ cor.character-multiplicity

Expanding over direct sums and applying orthogonality of irreducible characters

The character formula for direct sums gives $\chi_V=\sum_j(n_j\cdot1_F)\chi_{V_j}$. Pairing with $\chi_{V_i}$ and using bilinearity yields
$$\langle\chi_V,\chi_{V_i}\rangle=\sum_j (n_j\cdot1_F)\langle\chi_{V_j},\chi_{V_i}\rangle.$$
By orthogonality of irreducible characters the corresponding term vanishes when $j\ne i$, and the pairing is one when $j=i$. Thus only $n_i\cdot1_F$ remains on the right. In characteristic zero this uniquely determines the integer $n_i$.

> continued in proofs/imp.character-multiplicity.en.2.md
