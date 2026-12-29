# imp.bw-cauchy · implication · reviewed translation

1. **Boundedness.** Take $\varepsilon = 1$ to obtain $N_0$ such that $m, n \ge N_0$ implies $|x_m - x_n| < 1$. Thus for $n \ge N_0$ we have $|x_n| \le |x_{N_0}| + 1$. There are only finitely many initial terms, namely the first $N_0 - 1$, so $\{x_n\}$ is bounded.
2. By Bolzano–Weierstrass there is a subsequence with $x_{n_k} \to x$.
3. **Convergence of the full sequence to $x$.** Given $\varepsilon > 0$ choose $N_1$ so that $m, n \ge N_1$ implies $|x_m - x_n| < \varepsilon / 2$ by the Cauchy property. Then choose $k$ with $n_k \ge N_1$ and $|x_{n_k} - x| < \varepsilon / 2$.

For $n \ge N_1$ we have

$$|x_n - x| \le |x_n - x_{n_k}| + |x_{n_k} - x| < \varepsilon$$

> continued in proofs/imp.bw-cauchy.en.3.md
