# imp.formal-series-laws · implication · draft translation

def.formal-power-series + thm.induction ⇒ prop.formal-series-laws

Comparing coefficients in every degree

**Multiplicative inverse.** Comparing constant coefficients of $FG=1$ gives $a_0b_0=1$. Conversely, if $a_0$ is invertible, put $b_0=a_0^{-1}$ and recursively define
$$b_n=-a_0^{-1}\sum_{j=1}^na_jb_{n-j}\qquad(n\ge1).$$
The right side uses only coefficients already known. The coefficient of degree $n$ in the convolution is then $a_0b_n+\sum_{j=1}^na_jb_{n-j}=0$, so $FG=1$.

**Composition.** If $b_0=0$, every nonzero monomial in $G^n$ has degree at least $n$. Thus to compute the coefficient of $F(G)$ in degree $d$, only terms with $n\le d$ need to be added, with no assumption of convergence.

> continued in proofs/imp.formal-series-laws.en.2.md
