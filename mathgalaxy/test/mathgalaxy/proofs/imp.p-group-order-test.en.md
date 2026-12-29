# imp.p-group-order-test · implication · reviewed translation

prop.cyclic-model + thm.lagrange + prop.cauchy-group-order + thm.fundamental-arithmetic ⇒ prop.p-group-order-test

Using elements of prime order to rule out other prime factors

If $|G|=p^n$, the order of each element is the order of the cyclic subgroup it generates. By Lagrange's theorem this divides $p^n$, so uniqueness of prime factorization makes it a power of $p$. Conversely, if a prime $q\ne p$ divided $|G|$, Cauchy's theorem would give an element of order $q$, contradicting the hypothesis. Thus $|G|$ must be a power of $p$.

[Chinese original](./imp.p-group-order-test.md)
