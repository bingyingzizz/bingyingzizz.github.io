# imp.unit-leading-polynomial-division · implication · draft translation

**Existence.** For $f=0$ take $q=r=0$; if $f\ne0$ and $\deg f<n$, take $q=0,r=f$. Otherwise put $m=\deg f\ge n$ and let $a$ be the leading coefficient of $f$. Since $b$ is a unit, put $c=ab^{-1}$ and
$$f_1=f-cx^{m-n}g.$$
The subtracted polynomial has no term of degree greater than $m$ and has coefficient $cb=a$ at degree $m$. Hence $f_1=0$ or $\deg f_1<m$. Induction on the degree of nonzero polynomials, or repeated elimination until the remainder is zero or of degree less than $n$, gives the desired decomposition. If the divisor is a constant unit of degree zero, the remainder must be zero; the same argument applies.

> continued in proofs/imp.unit-leading-polynomial-division.en.3.md
