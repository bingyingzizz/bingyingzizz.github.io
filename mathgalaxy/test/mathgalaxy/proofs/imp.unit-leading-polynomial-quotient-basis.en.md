# imp.unit-leading-polynomial-quotient-basis · implication · draft translation

thm.unit-leading-polynomial-division + prop.quotient-ring-construction + def.free-module + def.polynomial-ring-over-ring ⇒ prop.unit-leading-polynomial-quotient-basis

Uniqueness of remainders gives the free basis of low powers and the embedding of constants

By `thm.unit-leading-polynomial-division`, for every $g\in R[x]$ there are unique $q,r$ with $g=qf+r$ and either $r=0$ or $\deg r<d$. If another representative is $g+hf$, its quotient is $q+h$ and its remainder is still $r$. Uniqueness shows that each residue class has exactly one representative of degree less than $d$ (or zero). Conversely, two such representatives giving the same class have equal remainders.

> continued in proofs/imp.unit-leading-polynomial-quotient-basis.en.2.md
