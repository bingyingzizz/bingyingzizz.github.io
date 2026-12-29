# imp.implicit-function · implication · reviewed translation

The inverse preserves the first component, so write it as $\Theta(x,z)=(x,\theta(x,z))$. Choose open neighborhoods $V_0\ni a$ and $W\ni b$ with $V_0\times W\subset O$. On the open set $\{x:(x,0)\in P\}$ put $g(x)=\theta(x,0)$. Then $g$ is $C^1$ and $g(a)=b$. Take $V=V_0\cap g^{-1}(W)$, an open neighborhood of $a$.

For $x\in V$ we have $\Phi(x,g(x))=(x,0)$. If $y\in W$ also satisfies $F(x,y)=0$, both $(x,y)$ and $(x,g(x))$ belong to $O$, so injectivity gives $y=g(x)$. Finally, applying the chain rule to $F(x,g(x))=0$ gives $D_xF+D_yF\,Dg=0$ with both partial derivatives evaluated at $(x,g(x))$. Left multiplication by $(D_yF)^{-1}$ gives the formula.

[Chinese original](./imp.implicit-function.md)
