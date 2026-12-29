# imp.simplicial-homology-classes · implication · draft translation

def.simplicial-homology + prop.simplicial-boundary-square + def.chain-group + def.quotient-group ⇒ prop.simplicial-homology-classes

Quotient the cycle group by the boundary group

By `prop.simplicial-boundary-square`, $\partial_p\partial_{p+1}=0$, hence $B_p=\operatorname{im}\partial_{p+1}\subseteq\ker\partial_p=Z_p$. By `def.chain-group` the chain groups are abelian, as is the subgroup $Z_p$; thus $B_p$ is normal in it. By `def.quotient-group` equality of the cosets means exactly $z-z^{\prime}\in B_p$, i.e. their difference is the boundary of a chain one degree higher. Taking $z^{\prime}=0$ gives the zero-class criterion.

[Chinese original](./imp.simplicial-homology-classes.md)
