# imp.quotient-module-universal · implication · draft translation

prop.quotient-module-construction + def.quotient-module + def.module-hom ⇒ prop.quotient-module-universal

Defining a module homomorphism on cosets

If a factorization exists, then $f(n)=\bar f(\pi(n))=\bar f(0)=0$ for every $n\in N$, so $N\subseteq\ker f$. Conversely, suppose $N\subseteq\ker f$. If $m-m'\in N$, then $f(m)-f(m')=f(m-m')=0$, so the value depends only on the coset; hence $\bar f(m+N)=f(m)$ is well defined. From $f(m+m')=f(m)+f(m')$ and $f(am)=af(m)$ it follows that $\bar f$ preserves addition and scalar multiplication. This definition gives the factorization, and surjectivity of the projection guarantees uniqueness.

> continued in proofs/imp.quotient-module-universal.en.2.md
