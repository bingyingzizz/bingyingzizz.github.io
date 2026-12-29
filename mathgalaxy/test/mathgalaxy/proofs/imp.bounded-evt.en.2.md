# imp.bounded-evt · implication · draft translation

1. For each $n \ge 1$, $M - 1/n$ is not an upper bound of $f(X)$, so there exists $x_n \in X$ such that $f(x_n) > M - 1/n$.
2. $X$ is compact $\implies$ sequentially compact (see 'Three equivalent characterizations of compactness'), so $\{x_n\}$ has a subsequence $x_{n_k} \to x^{*} \in X$.
3. $f$ is continuous $\implies$ $f(x_{n_k}) \to f(x^{*})$. On the other hand, step 1 gives $f(x_{n_k}) \to M$ (by the squeeze theorem: $M - 1/n_k < f(x_{n_k}) \le M$). Uniqueness of limits gives $f(x^{*}) = M$.
4. Consequently $f(x^{*}) = M = \sup f(X) \ge f(x)$ holds for every $x \in X$, that is, $x_{\max} = x^{*}$.

Replacing $f$ by $-f$ gives the minimum. ∎

> continued in proofs/imp.bounded-evt.en.3.md
