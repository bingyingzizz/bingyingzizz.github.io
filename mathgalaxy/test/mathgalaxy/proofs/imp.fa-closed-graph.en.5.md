# imp.fa-closed-graph · implication · draft translation

For every $x\in E$, exactly one point $(x,u(x))$ of the graph projects to it, so $\pi_1$ is bijective. By the bounded inverse theorem, $\pi_1^{-1}:E\to G(u)$ is bounded. Reading off the second coordinate through $\pi_2$ gives $u=\pi_2\circ\pi_1^{-1}$. By the norm inequality for composition of operators, $\|u\| \le \|\pi_2\|\,\|\pi_1^{-1}\|$. Thus $\|u(x)-u(y)\|\le\|u\|\,\|x-y\|$, so $u$ is continuous.

Only the first projection needs to be inverted. The second merely reads the function value and need not be injective or surjective. Defining the second projection on the entire product gives the same composition, since the inverse of the first projection always takes values in the graph.

[Chinese original](./imp.fa-closed-graph.md)
