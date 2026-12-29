# imp.fully-faithful-reflects-iso · implication · draft translation

def.ff-faithful + def.isomorphism ⇒ prop.fully-faithful-reflects-iso

Lift the inverse morphism and then cancel the functor using faithfulness

Since $F$ is a full functor, there exists $g:Y\to X$ such that $F(g)=F(f)^{-1}$. Hence
$$F(gf)=F(g)F(f)=1_{F(X)}=F(1_X),\qquad F(fg)=1_{F(Y)}=F(1_Y).$$
Faithfulness gives $gf=1_X$ and $fg=1_Y$, so $g$ is inverse to $f$.

[Chinese original](./imp.fully-faithful-reflects-iso.md)
