# imp.orthogonal-splitting · implication · draft translation

thm.gram-schmidt + def.orthogonal-complement ⇒ prop.orthogonal-splitting

Subtract from the vector its components along the basis vectors

By conjugate linearity of the inner product, $U^\perp$ is closed under linear combinations. A vector in the intersection is orthogonal to itself, so it is zero. Apply Gram–Schmidt to a basis of $U$ to obtain an orthonormal basis $e_1,\ldots,e_k$. Given $v\in V$, set $u=\sum_i\langle v,e_i\rangle e_i$. Computing term by term gives $\langle v-u,e_j\rangle=0$, hence $v-u\in U^\perp$. If $U=0$, the empty sum gives $u=0$. Thus the decomposition exists, and the zero intersection gives uniqueness.

> continued in proofs/imp.orthogonal-splitting.en.2.md
