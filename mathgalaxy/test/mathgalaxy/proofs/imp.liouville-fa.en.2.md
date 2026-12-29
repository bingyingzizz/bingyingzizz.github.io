# imp.liouville-fa · implication (derived) · reviewed translation

**The function $1/p$ is bounded.** By the triangle inequality and multiplicativity of the modulus, we first obtain a lower bound for $|p|$. We may assume $|z| \ge 1$. Then

$$|p(z)| \ge |a_n||z|^n - \sum_{k=0}^{n-1}|a_k||z|^k \ge |a_n||z|^n - n\,C\,|z|^{n-1},$$

where $C = \max_{k < n}|a_k|$.

For sufficiently large $|z|$ the right side is $\ge \frac{|a_n|}{2}|z|^n \to +\infty$.

Thus there exists $R_0$ such that whenever $|z| > R_0$, we have $|p(z)| \ge 1$ and hence $|g(z)| \le 1$.

> continued in proofs/imp.liouville-fa.en.3.md
