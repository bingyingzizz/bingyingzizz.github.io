# imp.q23-runge-domain-rational · implication · draft translation

For $Q$ at $s_0$ take its Laurent principal part $P_0$; if there is no pole, take zero. By `prop.laurent-singularity`, $Q-P_0$ extends holomorphically at $s_0$. Since $P_0$ is holomorphic on the disk $|z|<|s_0|$, `thm.taylor-complex` gives a Taylor series converging to it, whose partial sums converge uniformly on the compact set $\overline B(0,R)$ to $P_0$. Choose a partial-sum polynomial $q$ such that $\sup_K|P_0-q|<\varepsilon/2$. Let $T=Q-P_0+q$. It is still a rational function with possible finite poles only at $s_i\in\mathbb C\setminus\Omega$, and
$$\sup_K|f-T|\le\sup_K|f-Q|+\sup_K|P_0-q|<\varepsilon.$$

[Chinese original](./imp.q23-runge-domain-rational.md)
