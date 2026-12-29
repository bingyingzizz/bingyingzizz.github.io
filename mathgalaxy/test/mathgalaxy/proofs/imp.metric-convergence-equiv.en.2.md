# imp.metric-convergence-equiv · implication · draft translation

**Topological convergence implies metric convergence.** Given $\varepsilon>0$, the open ball $B(x,\varepsilon)$ is a neighborhood of $x$. Hence there exists $N$ such that when $n\ge N$ we have $x_n\in B(x,\varepsilon)$, that is, $d(x_n,x)<\varepsilon$.

**Uniqueness of limits.** Suppose $x_n\to x$ and $x_n\to y$. By the triangle inequality, for every $n$,
$$d(x,y)\le d(x_n,x)+d(x_n,y).$$
The right side can be made smaller than any positive number, so $d(x,y)=0$ and by nondegeneracy of the metric $x=y$.

[Chinese original](./imp.metric-convergence-equiv.md)
