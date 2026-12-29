# uniform convergence　`def.uniform-convergence`
English entry · root `../`
[in graph](../#n=def.uniform-convergence)　·　[Chinese page (authoritative)](./def.uniform-convergence.md)

## Statement · **draft**
Let $X$ be a set and $f_n,f:X\to\mathbb R$. The sequence $\{f_n\}$ is said to **converge uniformly** to $f$ if and only if

$$\forall \varepsilon > 0,\ \exists N,\ \forall n \ge N,\ \forall x \in X :\ |f_n(x) - f(x)| < \varepsilon$$

We write $f_n \rightrightarrows f$.

## Notes · **draft**
For uniform convergence, $N$ may depend on the error tolerance but not on $x$. For metric-valued functions, use the distance $d(f_n(x),f(x))$ in the target space instead of absolute value. For a criterion using the error over the entire domain, see `prop.uniform-sup-criterion`.

> continued in nodes/def.uniform-convergence.en.4.md
