# imp.projection-convex · implication · draft translation

**(1) Existence and uniqueness.** For each positive integer $n$, since $d$ is the infimum of all the norms $\|x-z\|$ (for $z\in C$) and $\sqrt{d^2+1/n}>d$, there exists a point whose distance from $x$ is less than that number. By the axiom of choice, choose $y_n\in C$ for each index so that $\|x-y_n\|^2\le d^2+1/n$. Since $\tfrac{y_n+y_m}2\in C$, the forward implication in `thm.parallelogram-inner-product`, namely the parallelogram law, gives

$$\|y_n - y_m\|^2 = 2\|x - y_n\|^2 + 2\|x - y_m\|^2 - 4\Bigl\| x - \tfrac{y_n + y_m}{2} \Bigr\|^2 \le \frac2n+\frac2m .$$

> continued in proofs/imp.projection-convex.en.3.md
