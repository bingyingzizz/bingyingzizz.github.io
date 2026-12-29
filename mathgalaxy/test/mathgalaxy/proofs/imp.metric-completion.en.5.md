# imp.metric-completion · implication · draft translation

**Compatible isometry.** In another completion $(Y,\rho)$, $(j(x_n))$ is Cauchy. By completeness of $Y$ it converges, and by `prop.metric-convergence-equiv` the limit is unique, so define $T([x_n])=\lim_n j(x_n)$. By the triangle inequality, the distances between two convergent sequences tend to the distance between their limits, so
$$\rho\bigl(\lim_n j(x_n),\lim_n j(y_n)\bigr)=\lim_n d(x_n,y_n).$$
Thus $T$ is well-defined and preserves distances. Constant sequences give $T\circ i=j$. Given $y\in Y$, density and countable choice give $x_n\in X$ such that $\rho(j(x_n),y)<1/n$, so $(x_n)$ is Cauchy and $T([x_n])=y$. Finally any compatible isometry must send the limit of $i(x_n)$ to the limit of 

> continued in proofs/imp.metric-completion.en.6.md
