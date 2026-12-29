# imp.manifold-boundary · implication · draft translation

def.boundary-manifold + thm.chain-rule-multi + prop.tangent-space-boundary-coordinates + prop.tangent-space-coordinates ⇒ prop.manifold-boundary

Examine the extremum of the last coordinate of a transition map at the boundary

**Part 1.** Let $(U,\varphi)$ and $(V,\psi)$ be charts containing $p$, with $x=\varphi(p)$ and $h=\psi\circ\varphi^{-1}$. Suppose $x^n<0$ but $h(x)^n=0$. Choose an open ball centered at $x$, denoted $B$, contained in $\{x^n<0\}$ and the domain of $h$. The map $h$ takes values in $\mathbb H^n$, so the function $h^n$ is nonpositive on $B$ and attains its maximum zero at $x$. Hence $\mathrm d(h^n)_x=0$ and the last row of $Dh(x)$ is zero, making it noninvertible.

> continued in proofs/imp.manifold-boundary.en.2.md
