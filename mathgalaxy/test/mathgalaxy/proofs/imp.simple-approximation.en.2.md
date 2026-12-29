# imp.simple-approximation · implication · reviewed translation

**(a)** For $n \ge 1$ and $k = 0, 1, \ldots, 2^{n}n - 1$ put
$$E_{n,k} := f^{-1}\bigl((k2^{-n}, (k+1)2^{-n}]\bigr), \qquad F_{n} := f^{-1}\bigl((n, +\infty]\bigr),$$
$$\varphi_{n} := \sum_{k} k\,2^{-n}\,\chi_{E_{n,k}} \;+\; n\,\chi_{F_{n}} \;+\; 0\cdot\chi_{f^{-1}(\{0\})}.$$
- **Simplicity.** Each $E_{n,k}$ and $F_{n}$ is measurable since $f$ is measurable and intervals are Borel. The function takes only finitely many values.
- **$0 \le \varphi_{n} \le f$.** On $E_{n,k}$ we have $k2^{-n} < f \le (k+1)2^{-n}$ and on $F_{n}$ we have $n < f$. Elsewhere the value is zero.
- **Monotonicity.** At step $n \to n+1$ the mesh is refined to $2^{-(n+1)}$ and the cutoff rises

> continued in proofs/imp.simple-approximation.en.3.md
