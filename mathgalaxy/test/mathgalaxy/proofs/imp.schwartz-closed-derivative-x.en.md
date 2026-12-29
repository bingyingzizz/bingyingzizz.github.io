# imp.schwartz-closed-derivative-x · implication · reviewed translation

def.schwartz-space + thm.derivative-rules ⇒ prop.schwartz-closed-derivative-x

Differentiation shifts the index, and multiplication by a coordinate calls for the Leibniz rule

**Differentiation.** Since $(f')^{(n)}=f^{(n+1)}$ we have $\sup|x|^k|(f')^{(n)}|=p_{n+1,k}(f)<\infty$, and $f'$ is smooth.

**Multiplication by $x$.** The function $xf$ is smooth. Inducting on $n\ge1$ by the product rule, applying `thm.derivative-rules` to real and imaginary parts separately, gives $(xf)^{(n)}=xf^{(n)}+nf^{(n-1)}$. For $n=0$ we have $(xf)^{(0)}=xf$. Thus

$$\sup|x|^k|(xf)^{(n)}|\le p_{n,k+1}(f)+n\,p_{n-1,k}(f)<\infty\quad(n\ge1),\qquad \sup|x|^k|xf|=p_{0,k+1}(f)<\infty .$$

∎

[Chinese original](./imp.schwartz-closed-derivative-x.md)
