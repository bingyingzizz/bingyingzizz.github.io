# imp.real-ordered-field · implication · draft translation

For density, suppose $\alpha < \beta$. Choose representatives $x \in \alpha$ and $y \in \beta$ and a positive rational number $q$ such that whenever $n \ge N_{1}$ we have $x_n + q \le y_n$. By the Cauchy condition choose $N \ge N_{1}$ so that whenever $m, n \ge N$ we have $|x_m - x_n| < q/4$ and $|y_m - y_n| < q/4$. Let the rational number be $r := (x_N + y_N)/2$. For every $n \ge N$,
$$r - x_n = \tfrac{y_N - x_N}{2} + (x_N - x_n) \ge \tfrac{q}{2} - \tfrac{q}{4} = \tfrac{q}{4},\qquad y_n - r = \tfrac{y_N - x_N}{2} + (y_n - y_N) \ge \tfrac{q}{4}.$$
Thus the constant sequence $r$ satisfies $\alpha < [r] < \beta$.

> continued in proofs/imp.real-ordered-field.en.6.md
