# Riemann's Removable Singularity Theorem　`thm.riemann-removable`
English entry · root `../`
[in graph](../#n=thm.riemann-removable)　·　[Chinese page (authoritative)](./thm.riemann-removable.md)

$$\lim_{z \to a} (z - a) f(z) = 0.$$
Equivalently, $f(z) = o(|z - a|^{-1})$.

Then $a$ is a **removable singularity** of $f$: there exists a holomorphic extension of $f$ to $B(a, r)$.

## Notes · **reviewed**
For a function holomorphic on a punctured disk, local boundedness near the puncture implies $(z-a)f(z)\to0$. Conversely, this limit condition gives a holomorphic extension, which is bounded on a smaller closed disk. For example, extend $\sin z/z$ at $0$ by the value $1$. The function $1/(z-a)$ fails the limit condition.

> continued in nodes/thm.riemann-removable.en.3.md
