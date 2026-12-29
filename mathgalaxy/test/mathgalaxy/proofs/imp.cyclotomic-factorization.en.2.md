# imp.cyclotomic-factorization · implication · draft translation

We use induction on $n$. We have $\Phi_1=x-1$. Let $n>1$ and suppose the result holds for smaller indices. Set $Q=\prod_{d\mid n,\,d<n}\Phi_d$, which is monic and has integer coefficients. Since it is monic, we can carry out division with remainder in $\mathbb Z[x]$: as long as the remainder $r$ (initially $x^n-1$) is nonzero and has degree at least $\deg Q$, subtract the leading coefficient of $r$ times the appropriate power of $x$ times $Q$. The coefficients remain integers and the degree strictly decreases, so the process terminates and gives $x^n-1=Qs+r$, with $s,r\in\mathbb Z[x]$ and $r=0$ or $\deg r<\deg Q$. In $\mathbb C[x]$ we also have $x^n-1=Q\Phi_n$. By the uniqueness of division wi

> continued in proofs/imp.cyclotomic-factorization.en.3.md
