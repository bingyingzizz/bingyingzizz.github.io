# imp.sine-harmonic-partial-bound · implication · draft translation

By `prop.complex-exp-polar`, pairing positive and negative frequencies gives
$$q_N(t)=\sum_{1\le |n|\le N}\frac{e^{int}}{n}=2i\sum_{n=1}^N\frac{\sin(nt)}n.$$
For $0<r<1$, the geometric series $\sum_{n\ge1}s^{n-1}e^{int}$ on $0\le s\le r$ is uniformly dominated by $\sum_{n\ge1}r^{n-1}$. This real majorant series converges by `thm.geometric-series`, so `prop.weierstrass-m-test` applies. Put $q=se^{it}$. By the addition formula for the exponential and $(1-q)\sum_{j=0}^{m-1}q^j=1-q^m$, since $|q^m|\le r^m\to0$, the original series has sum $e^{it}/(1-se^{it})$. Taking imaginary parts first introduces an error at most the modulus of the complex error, so the real-valued series converges un

> continued in proofs/imp.sine-harmonic-partial-bound.en.3.md
