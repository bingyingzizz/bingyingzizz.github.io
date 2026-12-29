# imp.cyclotomic-five-irreducibility · implication · draft translation

prop.cyclotomic-mod-p-factorization + lem.cyclotomic-factorization ⇒ prop.cyclotomic-five-irreducibility

Compute, case by case, the order of $[p]$ modulo $5$

By `lem.cyclotomic-factorization`, $x^5-1=\Phi_1(x)\Phi_5(x)=(x-1)\Phi_5(x)$, so $\Phi_5=x^4+x^3+x^2+x+1$, and its reduction is precisely $P$. Since $p\ne5$, we may apply `prop.cyclotomic-mod-p-factorization` with $n=5$. In this case $\varphi(5)=4$, so $P$ is a product of $4/d$ pairwise distinct monic irreducible polynomials of degree $d$, where $d$ is the order of $[p]$ in $(\mathbb Z/5\mathbb Z)^\times$.

> continued in proofs/imp.cyclotomic-five-irreducibility.en.2.md
