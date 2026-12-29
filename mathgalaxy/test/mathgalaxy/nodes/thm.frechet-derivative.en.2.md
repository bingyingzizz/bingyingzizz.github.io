# Fréchet Derivative　`thm.frechet-derivative`
English entry · root `../`
[in graph](../#n=thm.frechet-derivative)　·　[Chinese page (authoritative)](./thm.frechet-derivative.md)

## Statement · **draft**
Let $E,F$ be normed spaces over the same scalar field, real or complex, with $\Omega\subseteq E$ open and $a\in\Omega$. We say that $f:\Omega\to F$ is **Fréchet differentiable** at $a$ if there exists a bounded linear operator $T\in B(E,F)$ satisfying
$$\lim_{h\to0,\ h\ne0}\frac{\|f(a+h)-f(a)-Th\|}{\|h\|}=0.$$
When $E=\{0\}$, there are no nonzero increments. Use the remainder condition instead: for each $\varepsilon>0$, there exists $\delta>0$ such that if $\|h\|<\delta$ and $a+h\in\Omega$, then $\|f(a+h)-f(a)-Th\|\le\varepsilon\|h\|$. In this case the remainder is ident

> continued in nodes/thm.frechet-derivative.en.3.md
