# imp.image-preimage-laws · implication · draft translation

def.preimage + def.bijection + def.subset + ax.ext ⇒ prop.image-preimage-laws

Check membership pointwise, using singletons and the codomain for the converses

By `def.preimage`, both inclusion conditions express that each $x\in A$ satisfies $f(x)\in B$. Taking $B=f(A)$ gives the first inclusion. If $x\in f^{-1}(f(A))$, then there exists $a\in A$ such that $f(x)=f(a)$. The injectivity condition in `def.bijection` gives $x=a\in A$. Conversely, if equality holds for every $A$, then $f(x)=f(a)$ implies $x\in f^{-1}(f(\{a\}))=\{a\}$, so $f$ is injective.

> continued in proofs/imp.image-preimage-laws.en.2.md
