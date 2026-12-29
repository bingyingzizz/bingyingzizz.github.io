# imp.cyclotomic-mod-p-factorization · implication · draft translation

**Number of factors.** By `prop.cyclotomic-reduction-roots`, $X^n-1$ has no repeated roots. Its factor $\overline{\Phi_n}$ therefore has no repeated roots either, so its monic irreducible factors are pairwise distinct. Write the factorization using `thm.poly-ufd`. If there are $r$ monic factors, each of degree $d$, then the leading term of the product is $X^{rd}$. Comparing degrees gives $rd=\varphi(n)$, so there are exactly $\varphi(n)/d$ factors.

Therefore $\overline{\Phi_n}$ is irreducible if and only if $d=\varphi(n)$. The group of units has exactly $\varphi(n)$ elements, so this is in turn equivalent to $[p]$ generating the whole group of units.

> continued in proofs/imp.cyclotomic-mod-p-factorization.en.5.md
