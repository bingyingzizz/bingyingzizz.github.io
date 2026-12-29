# imp.nt-fta · implication · draft translation

lem.euclid-prime-divisor + thm.induction + def.prime + prop.nat-well-order ⇒ thm.fundamental-arithmetic

Unique factorization by induction and Euclid’s lemma

**Existence:** If there is an integer $n>1$ without a factorization, take the least such integer by the well-ordering of the natural numbers. If $n$ is prime, it already supplies a factorization; otherwise $n=ab$, with $1<a,b<n$. By minimality, $a,b$ each admit a factorization, and multiplying them gives a factorization of $n$ (then reorder by size and collect equal prime factors), a contradiction.

**Uniqueness:** Suppose $p_{1}\cdots p_{r} = q_{1}\cdots q_{s}$.

> continued in proofs/imp.nt-fta.en.2.md
