# imp.finite-free-tensor-dual · implication · reviewed translation

prop.module-dual-tensor-hom + prop.balanced-tensor-universal + prop.tensor-symmetry + def.module-hom + def.module-dual ⇒ cor.finite-free-tensor-dual

Use the duality isomorphism and currying

If $M$ is finitely generated projective, applying the isomorphism from dual tensors to Hom to $(M,N^*)$ gives $M^*\otimes_RN^*\cong\operatorname{Hom}_R(M,N^*)$.

**Currying.** Given a linear map $T:M\to N^*$, the pairing $(m,n)\mapsto T(m)(n)$ is additive in both variables, $R$-linear and balanced, so the universal property of tensor products gives a unique $\widehat T\in(M\otimes_RN)^*$ with $\widehat T(m\otimes n)=T(m)(n)$.

> continued in proofs/imp.finite-free-tensor-dual.en.2.md
