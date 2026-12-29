# imp.injective-criterion · implication · draft translation

**(1) $\iff$ (3).** Composition preserves addition in each variable, so $\operatorname{Hom}(-, I) : \mathcal A^{\mathrm{op}} \to \mathbf{Ab}$ is an additive functor. The short exact sequences in $\mathcal A^{\mathrm{op}}$ are precisely the reversals of short exact sequences $0 \to A \to B \to C \to 0$ in $\mathcal A$. By `prop.exact-functor-short-exact`, (3) is equivalent to each such sequence giving the short exact sequence
$$0 \to \operatorname{Hom}(C, I) \to \operatorname{Hom}(B, I) \to \operatorname{Hom}(A, I) \to 0.$$
A map out of $B$ annihilating $A \to B$ factors uniquely through $C$ by the cokernel property. Thus the sequence is always exact at its first two nonzero terms. The remaining conditi

> continued in proofs/imp.injective-criterion.en.3.md
