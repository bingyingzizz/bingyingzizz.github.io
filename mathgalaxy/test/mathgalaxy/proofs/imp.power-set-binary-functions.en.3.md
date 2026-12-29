# imp.power-set-binary-functions · implication · draft translation

Conversely, given $f:X\to\{0,1\}$, let $S=f^{-1}(\{1\})$; then $S\in\mathcal P(X)$. If $x\in S$, then $f(x)=1=\chi_S(x)$. If $x\notin S$, then $f(x)\ne1$, and $f(x)$ can only be $0$ or $1$, hence $f(x)=0=\chi_S(x)$. Thus $\chi_S=f$.

Therefore $f\mapsto f^{-1}(\{1\})$ is the two-sided inverse of $S\mapsto\chi_S$. By `prop.bijection-inverse`, both are bijections. ∎

[Chinese original](./imp.power-set-binary-functions.md)
