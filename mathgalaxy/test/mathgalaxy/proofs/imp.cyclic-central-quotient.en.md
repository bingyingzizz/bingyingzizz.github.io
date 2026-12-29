# imp.cyclic-central-quotient · implication · draft translation

def.quotient-group + def.cyclic-group + def.abelian-group ⇒ lem.cyclic-central-quotient

Write each element as a power of the generator times a central element

For arbitrary $z\in Z$ and $g\in G$, we have $gzg^{-1}=z$, so $Z\trianglelefteq G$. Choose $a\in G$ such that $aZ$ generates $G/Z$. Any $g_1,g_2\in G$ can be written as $g_i=a^{m_i}z_i$, with $m_i\in\mathbb Z$ and $z_i\in Z$. Since $z_i$ commute with all elements and powers of $a$ commute with each other,
$$g_1g_2=a^{m_1+m_2}z_1z_2=g_2g_1.$$
Hence $G$ is abelian. ∎

> continued in proofs/imp.cyclic-central-quotient.en.2.md
