# interchange of integral and limit　`thm.uniform-limit-integral`
English entry · root `../`
[in graph](../#n=thm.uniform-limit-integral)　·　[Chinese page (authoritative)](./thm.uniform-limit-integral.md)

## Statement · **draft**
Let $a<b$, let each real-valued function $f_n$ be Riemann integrable on $[a,b]$, and suppose $f_n\rightrightarrows f$. Then $f$ is also Riemann integrable and
$$\lim_{n\to\infty}\int_a^b f_n(x)\,\mathrm dx=\int_a^b f(x)\,\mathrm dx.$$
More explicitly, the integral error satisfies
$$\left|\int_a^b f_n-\int_a^b f\right|\le(b-a)\sup_{x\in[a,b]}|f_n(x)-f(x)|.$$

> continued in nodes/thm.uniform-limit-integral.en.3.md
