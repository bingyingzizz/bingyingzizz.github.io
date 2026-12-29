# imp.hom-tensor-adjunction-ring-hom · implication · draft translation

prop.balanced-tensor-universal + def.scalar-restriction + def.module-hom + def.module + def.adjoint ⇒ thm.hom-tensor-adjunction-ring-hom

Construct inverse maps via the universal property for balanced biadditive maps

**Well-defined S-module structure.** Fix $s\in S$. The map $(m,n)\mapsto m\otimes sn$ is biadditive and $R$-balanced ($mr\otimes sn=m\otimes\varphi(r)sn=m\otimes s(\varphi(r)n)$, using commutativity of $S$), so by `prop.balanced-tensor-universal` it induces an endomorphism of the additive group, denoted by $s\cdot$. The module axioms are checked directly on pure tensors.

> continued in proofs/imp.hom-tensor-adjunction-ring-hom.en.2.md
