# imp.injective-criterion · implication · reviewed translation

**(2) $\iff$ (4).** A short exact sequence $0 \to I \to M \to M'' \to 0$ splits if and only if $I \to M$ has a retraction. This is the retraction criterion of `prop.split-exact-biproduct`. Every monomorphism $I \rightarrowtail M$ sits in such a sequence.

**The last statement.** Suppose $M'$ is injective. By (4) the sequence splits, and $M \cong M' \oplus M''$. Since $\operatorname{Hom}(-, M' \oplus M'') \cong \operatorname{Hom}(-, M') \times \operatorname{Hom}(-, M'')$, a direct sum is injective if and only if both summands are injective. As $M'$ is already injective, $M$ is injective $\iff$ $M''$ is injective. $\blacksquare$

[Chinese original](./imp.injective-criterion.md)
