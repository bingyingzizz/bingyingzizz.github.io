# imp.poly-quotient-crt · implication · reviewed translation

thm.crt-rings + thm.poly-ufd + prop.polynomial-bezout ⇒ cor.poly-quotient-crt

Verify that the ideal powers are pairwise comaximal, then apply the Chinese remainder theorem

Write $I_i=(p_i^{m_i})$.

**Pairwise comaximality.** Suppose $i\ne j$. By `prop.polynomial-bezout`, the two powers $p_i^{m_i}$ and $p_j^{m_j}$ have a monic greatest common divisor $d$ that generates $I_i+I_j$. If $\deg d\ge1$, then $d$ has an irreducible factor. By unique factorization (`thm.poly-ufd`), the monic normalization of this factor must equal both $p_i$ and $p_j$, contradicting $p_i\ne p_j$. Hence $d=1$ and $I_i+I_j=F[x]$.

> continued in proofs/imp.poly-quotient-crt.en.2.md
