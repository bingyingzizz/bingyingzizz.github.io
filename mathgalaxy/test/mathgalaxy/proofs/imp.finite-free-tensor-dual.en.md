# imp.finite-free-tensor-dual · implication · draft translation

prop.module-dual-tensor-hom + prop.balanced-tensor-universal + prop.tensor-symmetry + def.module-hom + def.module-dual ⇒ cor.finite-free-tensor-dual

Use the duality isomorphism and currying

If $M$ is finitely generated projective, apply the isomorphism from the dual tensor to Hom to $(M,N^*)$ to obtain $M^*\otimes_RN^*\cong\operatorname{Hom}_R(M,N^*)$.

**Currying.** Given a linear map $T:M\to N^*$, the pairing $(m,n)\mapsto T(m)(n)$ is additive and $R$-linear in both variables and balanced. By the universal property of tensor products, it gives a unique $\widehat T\in(M\otimes_RN)^*$ satisfying $\widehat T(m\otimes n)=T(m)(n)$.

> continued in proofs/imp.finite-free-tensor-dual.en.2.md
