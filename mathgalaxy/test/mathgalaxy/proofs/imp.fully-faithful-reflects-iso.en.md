# imp.fully-faithful-reflects-iso · implication · reviewed translation

def.ff-faithful + def.isomorphism ⇒ prop.fully-faithful-reflects-iso

Lift the inverse morphism, then cancel the functor by faithfulness

Since $F$ is a full functor, there is $g:Y\to X$ with $F(g)=F(f)^{-1}$. Then
$$F(gf)=F(g)F(f)=1_{F(X)}=F(1_X),\qquad F(fg)=1_{F(Y)}=F(1_Y).$$
Faithfulness gives $gf=1_X$ and $fg=1_Y$, so $g$ is the inverse of $f$.

[Chinese original](./imp.fully-faithful-reflects-iso.md)
