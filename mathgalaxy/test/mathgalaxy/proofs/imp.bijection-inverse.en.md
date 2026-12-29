# imp.bijection-inverse · implication · draft translation

def.bijection + def.rel ⇒ prop.bijection-inverse

Exchange the two coordinates of the ordered pairs of a bijection

If $f$ is bijective, for each $b\in B$, surjectivity provides $a$ such that $f(a)=b$, and injectivity ensures that $a$ is unique. Thus the inverse relation is a map $g$, and $g(f(a))=a$, $f(g(b))=b$. These two equations also show that $g$ is surjective and injective. If $h$ is another inverse, then $h=h\circ(f\circ g)=(h\circ f)\circ g=g$.

Conversely, if there is a two-sided inverse $g$, then the equality $f(a)=f(a')$ yields, upon applying $g$ to both sides, $a=a'$, and every $b=f(g(b))$ has a preimage.

[Chinese original](./imp.bijection-inverse.md)
