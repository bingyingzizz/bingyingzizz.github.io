# imp.central-series-test · implication · reviewed translation

thm.subgroup-correspondence + prop.centralizer-subgroup + prop.generated-subgroup + def.nilpotent-group + prop.quotient-group-construction ⇒ prop.central-series-test

Transferring the commutator condition at each step to the upper central series

The center of any group $Q$ is the centralizer $Z(Q)=C_Q(Q)$ of the whole group and hence is a subgroup. For $z\in Z(Q)$ and $q\in Q$ we have $qzq^{-1}=z$, so the center is normal. Starting with the trivial normal subgroup and taking the preimage of the center of the quotient group at each step, we see by induction using the subgroup correspondence theorem that each $Z_i$ is normal in $G$. Thus the upper central series is well defined.

> continued in proofs/imp.central-series-test.en.2.md
