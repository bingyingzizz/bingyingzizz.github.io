# imp.primes-one-mod-n · implication · reviewed translation

Suppose $n\ge2$ and put $P=n\prod_{p\in S}p$ (the empty product is $1$). By `lem.cyclotomic-factorization`, the polynomial $\Phi_n$ is monic, nonconstant and has integer coefficients. **Proof of $\Phi_n(0)=1$.** We have $\Phi_1(0)=-1$. In $x^n-1=\prod_{d\mid n}\Phi_d(x)$ set $x=0$. The left side is $-1$. By induction for $n\ge2$, for each proper divisor $d>1$ the value $\Phi_d(0)$ is $1$, so $\Phi_n(0)=1$.

**Existence of a prime factor.** The condition $\Phi_n(x)\in\{0,1,-1\}$ has only finitely many solutions by `prop.root-bound`. Choose a positive integer $t$ large enough that $|\Phi_n(tP)|>1$. Put $x=tP$ and choose a prime satisfying $q\mid\Phi_n(x)$.

> continued in proofs/imp.primes-one-mod-n.en.3.md
