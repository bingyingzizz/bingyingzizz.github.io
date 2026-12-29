# imp.morse-lemma · implication · draft translation

**Step one. Taylor’s formula with integral remainder.** Fix $x\in B$ and set $\varphi(t)=f(tx)$ for $0\le t\le1$. This function is of class $C^2$. On $[0,1]$, expand $\varphi$ to first order using `thm.taylor-integral-remainder`. Then apply the chain rule twice along the line and use $\varphi'(0) = Df(0)x = 0$ (criticality):
$$f(x) = \varphi(1) - \varphi(0) = \varphi'(0) + \int_0^1 (1 - t)\,\varphi''(t)\,dt = \sum_{i,j} h_{ij}(x)\,x_i x_j, \qquad h_{ij}(x) := \int_0^1 (1 - t)\,\partial_i\partial_j f(tx)\,dt.$$

> continued in proofs/imp.morse-lemma.en.3.md
