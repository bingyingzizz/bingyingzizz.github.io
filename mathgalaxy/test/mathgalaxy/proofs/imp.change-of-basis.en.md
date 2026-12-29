# imp.change-of-basis · implication · draft translation

thm.matrix-linear-map + prop.matrix-inverse-laws + prop.matrix-invertibility ⇒ thm.change-of-basis

Change basis using the two coordinate representations of the identity map

The matrix of the identity map from coordinates in the new basis to coordinates in the old basis is $P$, and denote the reverse matrix by $Q$. By correspondence between composition and matrix multiplication, composing them in either order gives the identity, so $QP=PQ=I$, that is, $Q=P^{-1}$. Given coordinates in the new basis, first multiply by $P$ to convert to the old basis, then by the old matrix $A$, and finally by $Q$, obtaining $P^{-1}AP$.

> continued in proofs/imp.change-of-basis.en.2.md
