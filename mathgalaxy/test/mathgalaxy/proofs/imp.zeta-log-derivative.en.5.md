# imp.zeta-log-derivative · implication · draft translation

**Exponentiate.** Summing over $p\le P$ gives
$$\exp\Bigl(\sum_{p\le P}B(p^{-s})\Bigr)=\prod_{p\le P}\frac1{1-p^{-s}}.$$
The difference between the exponent on the left and $H(s)$ consists only of terms indexed by $n>P$. Its modulus is bounded by $\sum_{n>P}n^{-1-\delta}$, which tends to zero as $P\to\infty$. The Euler product therefore gives $e^{H(s)}=\zeta(s)$, so $\zeta$ has no zeros in this half-plane.

**Differentiate.** By $e^H=\zeta$ we have $H'=\zeta'/\zeta$. Termwise differentiation gives
$$-\frac{\zeta'(s)}{\zeta(s)}=-H'(s)=\sum_p\sum_{k\ge1}(\log p)p^{-ks}=\sum_{n\ge2}\frac{\Lambda(n)}{n^s},$$
where the final equality again groups terms by $n=p^k$.

[Chinese original](./imp.zeta-log-derivative.md)
