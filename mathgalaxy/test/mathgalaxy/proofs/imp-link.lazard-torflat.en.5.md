# imp-link.lazard-torflat · implication · draft translation

**(2) $\implies$ (1).** $P_{1} \otimes N \to K_{1} \otimes N$ is surjective, and by right exactness of tensor its kernel is the image of $P_2\otimes N$. Hence $\operatorname{Tor}_{1}^{R}(F, N) = \ker(K_{1} \otimes N \to P_{0} \otimes N)$. Given $0 \to N' \to N \to N'' \to 0$, apply the snake lemma to the rows
$$K_{1} \otimes N' \to K_{1} \otimes N \to K_{1} \otimes N'' \to 0, \qquad 0 \to P_{0} \otimes N' \to P_{0} \otimes N \to P_{0} \otimes N''$$
and vertical maps (injectivity at the left of the lower row follows from flatness of $P_{0}$), obtaining the exact sequence
$$\operatorname{Tor}_{1}^{R}(F, N'') \to F \otimes N' \to F \otimes N.$$
Condition (2) makes the left term zero

> continued in proofs/imp-link.lazard-torflat.en.6.md
