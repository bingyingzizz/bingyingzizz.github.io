# imp.tu-arclength · implication · draft translation

**Uniqueness.** Denote the two unit-speed curves by $\gamma_i=\gamma\circ s_i^{-1}$, and put $\varphi=s_2\circ s_1^{-1}$. It is a $C^1$ map between intervals, with $\gamma_1=\gamma_2\circ\varphi$. Applying the chain rule and taking norms gives $|\varphi'|=1$. Since $\varphi'$ is continuous, if it takes both $1$ and $-1$, then by `thm.ivt` it has a zero, a contradiction. Thus $\varphi'$ is constantly equal to some $\varepsilon\in\{1,-1\}$. By `cor.constant-iff-zero-derivative`, $\varphi(\sigma)-\varepsilon\sigma$ is a constant $C$. Substituting $\sigma=s_1(t)$ gives $s_2=\varepsilon s_1+C$. If both parameters increase, $\varphi$ is increasing, so $\varepsilon=1$.

[Chinese original](./imp.tu-arclength.md)
