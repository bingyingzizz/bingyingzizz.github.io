# Euler–Maclaurin formula　`thm.euler-maclaurin`
English entry · root `../`
[in graph](../#n=thm.euler-maclaurin)　·　[Chinese page (authoritative)](./thm.euler-maclaurin.md)

## Statement · **reviewed**
Let $m\ge1$ be an integer, let $a<b$ be integers, and suppose $f\in C^{2m}[a,b]$. Write $B_j$ for the Bernoulli numbers and $B_j(\{x\})$ for the periodic extensions of the Bernoulli polynomials, with $B_1(\{x\})=\{x\}-\tfrac12$. Then
$$\sum_{k=a}^{b}f(k)=\int_a^b f(x)\,\mathrm{d}x+\frac{f(a)+f(b)}{2}+\sum_{r=1}^{m}\frac{B_{2r}}{(2r)!}\bigl(f^{(2r-1)}(b)-f^{(2r-1)}(a)\bigr)+R_m,$$
where the remainder is
$$R_m=-\int_a^b\frac{B_{2m}(\{x\})}{(2m)!}\,f^{(2m)}(x)\,\mathrm{d}x .$$

> continued in nodes/thm.euler-maclaurin.en.3.md
