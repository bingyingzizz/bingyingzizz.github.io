# imp.prufer-decomposition · implication · draft translation

thm.fundamental-arithmetic + thm.bezout + def.quotient-group ⇒ prop.prufer-decomposition

Decompose the denominator into coprime prime-power factors, then cancel termwise

Take arbitrary $a/n+\mathbb Z$, $n>1$. Let $n=\prod_i p_i^{e_i}$ be the prime factorization and $m_i=n/p_i^{e_i}$. The greatest common divisor of the $m_i$ is one, so repeated use of `thm.bezout` gives $\sum_i b_i m_i=1$. Hence $a/n=\sum_i ab_i/p_i^{e_i}$, yielding a finite decomposition. A class with denominator one is zero.

> continued in proofs/imp.prufer-decomposition.en.2.md
