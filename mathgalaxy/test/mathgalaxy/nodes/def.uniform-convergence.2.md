# 一致收敛　`def.uniform-convergence`　·　续页（第 2 页）
[在星图里打开](../#n=def.uniform-convergence)　·　第 1 页 [nodes/def.uniform-convergence.md](./def.uniform-convergence.md)

## English abstract · **draft** · machine-drafted, pending author review; Chinese is authoritative（续）
Let $X$ be a set and $f_n,f:X\to\mathbb R$. The sequence $\{f_n\}$ is said to **converge uniformly** to $f$ if and only if

$$\forall \varepsilon > 0,\ \exists N,\ \forall n \ge N,\ \forall x \in X :\ |f_n(x) - f(x)| < \varepsilon$$
We write $f_n \rightrightarrows f$.
For uniform convergence, $N$ may depend on the error tolerance but not on $x$. For metric-valued functions, use the distance $d(f_n(x),f(x))$ in the target space instead of absolute value. For a criterion using the error over the entire domain, see `prop.uniform-sup-criterion`.

> 续见 [nodes/def.uniform-convergence.3.md](./def.uniform-convergence.3.md)
