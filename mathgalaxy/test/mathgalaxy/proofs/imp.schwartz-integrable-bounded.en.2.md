# imp.schwartz-integrable-bounded · implication · reviewed translation

$$\int_{\mathbb R}|x|^k|f^{(n)}|\le p_{n,k}\cdot2+p_{n,k+2}\int_{|x|\ge1}x^{-2}dx .$$

For the remaining integral, on $[1,N]$ we have $\int_1^Nx^{-2}dx=1-1/N$ by `thm.ftc-riemann-part2` using the primitive $-x^{-1}$. Integrals of continuous functions in the Riemann and Lebesgue senses agree by `prop.riemann-implies-lebesgue`. Passing to $N\to\infty$ using the monotone convergence theorem gives $\int_1^\infty x^{-2}=1$ and, by symmetry, $\int_{|x|\ge1}x^{-2}dx=2$. Thus the original integral is $\le2p_{n,k}+2p_{n,k+2}$. ∎

[Chinese original](./imp.schwartz-integrable-bounded.md)
