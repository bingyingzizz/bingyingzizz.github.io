# imp.taylor · implication · draft translation

thm.rolle + thm.derivative-rules + prop.differentiable-implies-continuous + prop.continuous-arithmetic + def.derivative + def.higher-derivative + def.factorial ⇒ thm.taylor

Repeated applications of Rolle's theorem yield the Lagrange remainder

Fix $x\ne x_0$. Set $P(t)=\sum_{k=0}^n f^{(k)}(x_0)(t-x_0)^k/k!$, $M=(f(x)-P(x))/(x-x_0)^{n+1}$ and $\Phi(t)=f(t)-P(t)-M(t-x_0)^{n+1}$. The choice of $M$ gives $\Phi(x)=0$.

The difference quotient of $t-x_0$ is always one. Repeated use of the product rule shows that for $(t-x_0)^j$, the derivative of order $k$ at $x_0$ is nonzero only when $j=k$, in which case it equals $k!$. Thus for $0\le k\le n$ we have $P^{(k)}(x_0)=f^{(k)}(x_0)$, giving $\Phi^{(k)}(x_0)=0$.

> continued in proofs/imp.taylor.en.2.md
