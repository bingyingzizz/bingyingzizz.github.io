# imp.balanced-hom-tensor-adjunction · implication · draft translation

prop.balanced-tensor-universal + prop.tensor-bifunctor + def.adjoint + def.bimodule ⇒ thm.balanced-hom-tensor-adjunction

Expressing the balance relation as the linearity condition for homomorphisms of right modules

**Checking the two right actions.** The bimodule axioms imply $(mr)\otimes(ns)=m\otimes((rn)s)$, so right multiplication by $s$ preserves the balancing relation. Also, $h(r(ns))=h((rn)s)=h(rn)s$, so $hr$ is still a right $S$-module homomorphism. For successive right multiplications, $((hr)r')(n)=h(r(r'n))=h((rr')n)$. The remaining module axioms can be checked directly on pure tensors and function values.

> continued in proofs/imp.balanced-hom-tensor-adjunction.en.2.md
