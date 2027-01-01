# imp.univalent-limit · implication · draft translation

thm.weierstrass-convergence + thm.hurwitz ⇒ prop.univalent-limit

Univalence of the limit from local stability of zeros

By `thm.weierstrass-convergence`, the limit $f$ is holomorphic. Suppose $f$ is nonconstant. If $f(z_1)=f(z_2)=w$ and $z_1\ne z_2$, choose disjoint open neighborhoods of $z_1,z_2$ in $\Omega$. Since $f-w$ is not identically zero and $f_n-w$ converges uniformly on every compact subset to $f-w$, the local zero conclusion of `thm.hurwitz` implies that, for all sufficiently large $n$, $f_n-w$ has a zero in each of the two neighborhoods. Thus $f_n$ takes the value $w$ at two distinct points, contradicting its injectivity. Therefore $f$ is injective.

[Chinese original](./imp.univalent-limit.md)
