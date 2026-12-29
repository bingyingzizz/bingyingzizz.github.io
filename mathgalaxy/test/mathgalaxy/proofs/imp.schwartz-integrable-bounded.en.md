# imp.schwartz-integrable-bounded · implication · draft translation

def.schwartz-space + cor.continuous-measurable + thm.mct + thm.ftc-riemann-part2 + prop.riemann-implies-lebesgue ⇒ lem.schwartz-integrable-bounded

Control the tails with a quadratic weight and use continuity on a compact interval

By `def.schwartz-space`, $p_{n,k}(f)<\infty$ for every $n,k$. Abbreviate $p_{n,k}=p_{n,k}(f)$, so $x^kf^{(n)}$ is bounded. $x^kf^{(n)}$ is continuous and hence Borel measurable (`cor.continuous-measurable`). When $|x|\le1$, $|x|^k|f^{(n)}(x)|\le p_{n,k}$; when $|x|\ge1$, $|x|^k|f^{(n)}(x)|=x^{-2}\,|x|^{k+2}|f^{(n)}(x)|\le p_{n,k+2}\,x^{-2}$. Thus

$$\int_{\mathbb R}|x|^k|f^{(n)}|\le p_{n,k}\cdot2+p_{n,k+2}\int_{|x|\ge1}x^{-2}dx .$$

> continued in proofs/imp.schwartz-integrable-bounded.en.2.md
