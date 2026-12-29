# imp.maschke · implication · draft translation

Given a finite-dimensional representation $V$ and a subrepresentation $W$, first choose a linear complement (not necessarily invariant), using existence of complements. Then use the correspondence between idempotent operators and ordered direct sum decompositions to take a linear projection $p:V\to W$ such that $p|_W$ is the identity. This projection need not commute with the group action. Since $|G|$ is invertible in the field, average it:
$$P(v)=\frac1{|G|}\sum_{g\in G}g\,p(g^{-1}v).$$
Every term lies in $W$. If $w\in W$, then $g^{-1}w\in W$, so each term equals $w$, and hence $P(w)=w$.

> continued in proofs/imp.maschke.en.3.md
