# imp.simple-approximation · implication · reviewed translation

 from $n$ to $n+1$. Each old interval splits in two with neither new left endpoint below the old one. Above the old cutoff the new value is at least the old cutoff too, so $\varphi_{n} \le \varphi_{n+1}$.
- **Pointwise convergence.** If $f(x) < \infty$, then for $n > f(x)$ we have $0 \le f(x)-\varphi_{n}(x) \le 2^{-n} \to 0$. If $f(x) = +\infty$ then $\varphi_{n}(x) = n \to \infty$.
- **Uniform convergence where the function is bounded.** When $f \le M$ take $n > M$ to get $|f-\varphi_{n}| \le 2^{-n}$ independently of $x$.

> continued in proofs/imp.simple-approximation.en.4.md
