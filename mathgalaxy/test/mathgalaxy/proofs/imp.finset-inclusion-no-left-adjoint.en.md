# imp.finset-inclusion-no-left-adjoint · implication · draft translation

def.limit + def.adjoint + prop.power-set-binary-functions + cor.finite-power-set-count ⇒ ex.finset-inclusion-no-left-adjoint

Test cones with a singleton and test the adjunction with a two-element set

Suppose $(L,p_i)$ is the limit of the diagram $D$ in finite sets. Given a set $X$ and any cone $f_i:X\to D(i)$, for each $x\in X$ the values $f_i(x)$ give a cone with a singleton as vertex. A singleton is finite, so there exists a unique $\ell_x\in L$ satisfying, for every $i$, the equality $p_i(\ell_x)=f_i(x)$. The function $x\mapsto\ell_x$ factors the original cone, and is pointwise unique. This verifies the universal property of the limit in sets.

> continued in proofs/imp.finset-inclusion-no-left-adjoint.en.2.md
