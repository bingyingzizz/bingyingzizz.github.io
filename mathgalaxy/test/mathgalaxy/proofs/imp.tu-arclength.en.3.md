# imp.tu-arclength · implication · draft translation

Suppose $\sigma\to\sigma_0$ and $\sigma\ne\sigma_0$. Then $h(\sigma)\to h(\sigma_0)$, and the difference quotient of $h$ is the reciprocal of the difference quotient of $s$ between $h(\sigma),h(\sigma_0)$. Taking limits yields
$$h'(\sigma)=\frac1{\lVert\gamma'(h(\sigma))\rVert},$$
where the right-hand side is continuous. Thus $h\in C^1$. Put $\tilde\gamma=\gamma\circ h$; by the chain rule,
$$\tilde\gamma'(\sigma) = \gamma'(h(\sigma))\,h'(\sigma),\qquad \lVert\tilde\gamma'(\sigma)\rVert = 1 .$$
When $I=[a,b]$ and $t_0=a$, we have $s(a)=0$ and $s(b)=L(\gamma)$.

> continued in proofs/imp.tu-arclength.en.4.md
