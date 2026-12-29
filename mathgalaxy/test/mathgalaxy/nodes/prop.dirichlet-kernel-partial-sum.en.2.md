# The Dirichlet kernel and the error formula for Fourier partial sums　`prop.dirichlet-kernel-partial-sum`
English entry · root `../`
[in graph](../#n=prop.dirichlet-kernel-partial-sum)　·　[Chinese page (authoritative)](./prop.dirichlet-kernel-partial-sum.md)

## Statement · **draft**
Let $f$ be a function of period $2\pi$, Riemann integrable over a period. For a nonnegative integer $N$ put
$$D_N(t)=\sum_{|k|\le N}e^{ikt}=\frac{\sin((N+\tfrac12)t)}{\sin(t/2)},$$
At zeros of the denominator, use the value $2N+1$ from the finite sum. Its average over one period is $1$. Put $a_k=(2\pi)^{-1}\int_0^{2\pi}f(s)e^{-iks}\,ds$, $S_Nf(x)=\sum_{|k|\le N}a_ke^{ikx}$. Then
$$S_Nf(x)-f(x)=\frac1{2\pi}\int_{-\pi}^{\pi}\bigl(f(x-t)-f(x)\bigr)D_N(t)\,dt.$$

> continued in nodes/prop.dirichlet-kernel-partial-sum.en.3.md
