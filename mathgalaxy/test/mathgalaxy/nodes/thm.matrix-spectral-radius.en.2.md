# Growth of matrix powers and the spectral radius formula　`thm.matrix-spectral-radius`
English entry · root `../`
[in graph](../#n=thm.matrix-spectral-radius)　·　[Chinese page (authoritative)](./thm.matrix-spectral-radius.md)

For any vector norm $N$ on the matrix space,
$$\lim_{k\to\infty} N(A^k)^{1/k}=\rho(A).$$
In particular, $A^k\to0$ if and only if $\rho(A)<1$.

## Notes · **reviewed**
If the iteration $x_{k+1}=Ax_k+b$ has a fixed point $x_*$, then $x_k-x_*=A^k(x_0-x_*)$. To decide whether every starting point converges to that fixed point, it suffices to check the spectral radius. Even if some induced norm exceeds one, the iteration may converge.

## Incoming relations and proofs

> continued in nodes/thm.matrix-spectral-radius.en.3.md
