# imp.kummer-raabe · implication · draft translation

In the Kummer test take $c_n=n$. Then
$$K_n=n\frac{a_n}{a_{n+1}}-(n+1)=n\Bigl(\frac{a_n}{a_{n+1}}-1\Bigr)-1\to R-1 .$$
$R>1$: $\liminf K_n=R-1>0$, so the convergence case applies; moreover, $\sum1/c_n=\sum1/n$ diverges, satisfying Kummer's hypothesis (the convergence case needs only $c_n>0$, which still suffices here).
$R<1$: $K_n\to R-1<0$, so eventually $K_n\le0$; $\sum1/n$ diverges, giving divergence by the divergence case.
$R=1$: the harmonic series diverges; the terms of $\sum_{n\ge2}1/(n(\log n)^2)$ come from a positive decreasing function, and since $\int_2^b\frac{dx}{x(\log x)^2}=1/\log 2-1/\log b$ has a finite limit, this series converges by the integral test. Both satisfy $R=1$. In the second exa

> continued in proofs/imp.kummer-raabe.en.3.md
