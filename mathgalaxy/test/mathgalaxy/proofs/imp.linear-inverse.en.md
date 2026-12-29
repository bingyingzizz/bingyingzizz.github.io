# imp.linear-inverse · implication · draft translation

def.linear-isomorphism + prop.bijection-inverse + def.linear-map ⇒ prop.linear-inverse

Proving linearity of the inverse by uniqueness of preimages

If $T$ is a linear isomorphism, it is a bijection. By `prop.bijection-inverse`, it has a unique two-sided inverse $S$. Take any $y,z\in W$ and any scalar $a$. By linearity, $T(aS(y)+S(z))=ay+z$. Applying $S$ to both sides gives $aS(y)+S(z)=S(ay+z)$, so $S$ is linear as well. Conversely, if such a map $S$ exists, the same criterion for bijectivity shows that $T$ is a bijection and hence a linear isomorphism.

A linear map is a linear isomorphism if and only if it has a linear two-sided inverse. Such an inverse is unique.

[Chinese original](./imp.linear-inverse.md)
