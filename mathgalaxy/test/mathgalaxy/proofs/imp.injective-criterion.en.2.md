# imp.injective-criterion · implication · reviewed translation

**(1) $\iff$ (3).** Composition preserves addition in each variable, so $\operatorname{Hom}(-, I) : \mathcal A^{\mathrm{op}} \to \mathbf{Ab}$ is an additive functor. The short exact sequences in $\mathcal A^{\mathrm{op}}$ are exactly those obtained by reversing short exact sequences in $\mathcal A$ of the form $0 \to A \to B \to C \to 0$. By `prop.exact-functor-short-exact`, (3) is equivalent to every such sequence giving a short exact sequence
$$0 \to \operatorname{Hom}(C, I) \to \operatorname{Hom}(B, I) \to \operatorname{Hom}(A, I) \to 0.$$
A map out of $B$ that kills $A \to B$ factors uniquely through $C$ by the cokernel property, so this sequence is always exact at the first two nonzero terms. T

> continued in proofs/imp.injective-criterion.en.3.md
