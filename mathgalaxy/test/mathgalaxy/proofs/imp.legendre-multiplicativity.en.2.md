# imp.legendre-multiplicativity · implication · draft translation

If $p\mid a$ or $p\mid b$, $p\mid ab$, so both sides of the multiplicative identity are zero. Otherwise Euclid's lemma gives $p\nmid ab$. Write $n=(p-1)/2$ and apply `thm.euler-criterion` to $ab,a,b$:
$$\chi_p(ab)\equiv(ab)^n=a^nb^n\equiv\chi_p(a)\chi_p(b)\pmod p.$$
Both sides of the symbol comparison now lie in $\{1,-1\}$; the two values are distinct modulo an odd prime, so congruence implies equality as integers.

> continued in proofs/imp.legendre-multiplicativity.en.3.md
