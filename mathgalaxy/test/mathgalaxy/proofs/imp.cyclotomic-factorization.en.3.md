# imp.cyclotomic-factorization · implication · draft translation

We use induction on $n$. We have $\Phi_1=x-1$. Let $n>1$ and suppose the result holds for smaller indices. Set $Q=\prod_{d\mid n,\,d<n}\Phi_d$, which is monic and has integer coefficients. By `thm.unit-leading-polynomial-division`, since $Q$ is monic, division with remainder in $\mathbb Z[x]$ gives $x^n-1=Qs+r$, with $s,r\in\mathbb Z[x]$ and $r=0$ or $\deg r<\deg Q$. In $\mathbb C[x]$ we also have $x^n-1=Q\Phi_n$. By the uniqueness of division with remainder, $r=0$ and $\Phi_n=s\in\mathbb Z[x]$. Monicity is part of the definition. ∎

[Chinese original](./imp.cyclotomic-factorization.md)
