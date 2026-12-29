# imp.zorn-to-basis · implication · draft translation

lem.zorn + prop.independence-finite-character + prop.vector-scalar-laws + def.vs + def.linear-independence + def.linear-span ⇒ thm.vsbasis

Choose a maximal linearly independent subset of the given spanning set

Order by inclusion all linearly independent sets satisfying $S\subseteq A\subseteq G$, with $A$ ranging over these sets. In particular, $S$ is a candidate and is an upper bound for the empty chain.

Take a nonempty chain. Its union $U$ still lies between $S$ and $G$ under inclusion. By `prop.independence-finite-character`, $U$ is linearly independent and hence gives the required upper bound.

> continued in proofs/imp.zorn-to-basis.en.2.md
