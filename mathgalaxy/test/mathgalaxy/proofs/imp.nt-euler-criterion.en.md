# imp.nt-euler-criterion · implication · draft translation

thm.fermat-little + prop.root-bound + prop.zmodn-field + prop.quadratic-residue-count ⇒ thm.euler-criterion

Fermat's little theorem and the polynomial root bound characterize nonzero squares

Let $p$ be an odd prime and assume $p\nmid a$. Put $n=(p-1)/2$. By Fermat's little theorem, $a^{2n}\equiv1\pmod p$. The residue ring modulo $p$ is a field, so the only roots of $x^2-1=(x-1)(x+1)$ are $1$ and $-1$, hence $a^n\equiv\pm1\pmod p$.

If $a\equiv b^2\pmod p$, then $b$ is a nonzero class; by Fermat's little theorem, $a^n\equiv b^{p-1}\equiv1\pmod p$.

> continued in proofs/imp.nt-euler-criterion.en.2.md
