# imp.uniform-compact · implication · draft translation

1. $X$ is compact $\implies$ it is sequentially compact, $\{x_n\}$ has a subsequence $x_{n_k} \to x^{*} \in X$.
2. By $d(x_{n_k}, x_{n_k}') < 1/n_k \to 0$ and the triangle inequality, $x_{n_k}' \to x^{*}$ also holds.
3. The function $f$ is continuous at $x^{*}$, so $f(x_{n_k}) \to f(x^{*})$ and $f(x_{n_k}') \to f(x^{*})$.
4. Therefore $\rho(f(x_{n_k}), f(x_{n_k}')) \le \rho(f(x_{n_k}), f(x^{*})) + \rho(f(x^{*}), f(x_{n_k}')) \to 0$, contradicting the fact that it is always $\ge \varepsilon_0$.

By the Heine–Borel theorem the closed interval $[a,b]$ is a compact metric space. For a real-valued or complex-valued function, take $\rho(u,v)=|u-v|$ to obtain the special case. ∎

> continued in proofs/imp.uniform-compact.en.3.md
