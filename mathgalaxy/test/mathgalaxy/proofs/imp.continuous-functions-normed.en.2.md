# imp.continuous-functions-normed · implication · reviewed translation

Let $M$ be a Banach abelian group and $(f_j)$ a Cauchy sequence for the uniform norm. By the completeness in `def.banach-ab-group`, take the pointwise limit $f(x)=\lim_j f_j(x)$. Given $\varepsilon>0$, choose $N$ such that $\lVert f_j-f_k\rVert_\infty<\varepsilon/3$ for $j,k\ge N$. Letting $k$ tend to infinity pointwise gives $\lVert f_j(x)-f(x)\rVert\le\varepsilon/3$, simultaneously for all $x$. Fix one $j\ge N$; near any point, use the continuity of $f_j$ to keep its distance from its value at that point within $\varepsilon/3$, and add the approximation errors at both ends; this shows that $f$ is continuous. Hence the uniform limit still belongs to this group.

> continued in proofs/imp.continuous-functions-normed.en.3.md
