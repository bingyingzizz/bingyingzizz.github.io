# imp.pid-fg-torsionfree-free · implication · draft translation

thm.pid-fg-module-structure + def.torsion-free-module + prop.free-module-standard-universal ⇒ cor.pid-fg-torsionfree-free

Torsion-freeness rules out the nonzero torsion cyclic summands in the structure theorem

By the structure theorem for finitely generated modules, there are $r,k\ge0$ and nonzero nonunits $d_1,\ldots,d_k$ such that
$$M\cong R^r\oplus R/(d_1)\oplus\cdots\oplus R/(d_k).$$
If $k\ge1$, then the coset of $1$ in $R/(d_1)$ is nonzero, since $d_1$ is not a unit. It is also annihilated by the nonzero element $d_1$. Transporting it back to $M$ along the isomorphism gives a nonzero torsion element, contradicting the hypothesis.

> continued in proofs/imp.pid-fg-torsionfree-free.en.2.md
