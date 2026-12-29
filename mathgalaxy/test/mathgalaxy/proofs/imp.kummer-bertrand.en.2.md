# imp.kummer-bertrand · implication · reviewed translation

Suppose $\frac{a_n}{a_{n+1}}=1+\frac1n+\frac{\beta}{n\log n}+o\bigl(\frac1{n\log n}\bigr)$ and take $c_n=n\log n$ ($n\ge2$). Then
$$K_n=n\log n\cdot\frac{a_n}{a_{n+1}}-(n+1)\log(n+1).$$
By the mean value theorem, $\log(1+1/n)=1/(n+\theta_n)$, where $0<\theta_n<1$, hence $\log(1+1/n)=1/n+O(1/n^2)$. Expansion gives $(n+1)\log(n+1)=n\log n+\log n+1+O(1/n)$, while $n\log n\cdot\frac{a_n}{a_{n+1}}=n\log n+\log n+\beta+o(1)$. Subtracting the former expression from the latter gives $K_n=\beta-1+o(1)$.
$\beta>1$: $\liminf K_n>0$; the Kummer convergence case gives convergence (this case does not require $\sum1/c_n$).
$\beta<1$: eventually $K_n\le0$; additionally $\sum1/(n\log n)$ diverges

> continued in proofs/imp.kummer-bertrand.en.3.md
