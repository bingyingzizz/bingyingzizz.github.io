# imp.continuous-functions-normed · implication · draft translation

Suppose $M$ is a Banach abelian group and $(f_j)$ is a Cauchy sequence in the uniform norm. By completeness in `def.banach-ab-group`, take the pointwise limit $f(x)=\lim_j f_j(x)$. Given $\varepsilon>0$, choose $N$ so that for $j,k\ge N$, $\lVert f_j-f_k\rVert_\infty<\varepsilon/3$. Letting $k$ tend to infinity pointwise gives $\lVert f_j(x)-f(x)\rVert\le\varepsilon/3$, simultaneously for all $x$. Fix $j\ge N$; near any point, use the continuity of $f_j$ to bound the distance from its value at that point by $\varepsilon/3$, and add the approximation errors at both ends. This proves that $f$ is continuous. Thus the uniform limit still belongs to the group.

> continued in proofs/imp.continuous-functions-normed.en.3.md
