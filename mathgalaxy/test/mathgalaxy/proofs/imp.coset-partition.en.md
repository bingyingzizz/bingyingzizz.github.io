# imp.coset-partition · implication · reviewed translation

def.normal-subgroup + def.subgroup + prop.group-basic + def.subgroup-index ⇒ prop.coset-partition

Rewriting cosets using a common element and then taking inverses

Each left coset $aH$ has the same cardinality as $H$ because left multiplication by $a$ has inverse left multiplication by $a^{-1}$. For $h\in H$, we have $hH=H$ because left multiplication by $h$ and by $h^{-1}$ both preserve $H$ and are inverse to each other. If $b=ah$, then $bH=aH$. Conversely, if the two cosets are equal, then $b\in bH=aH$, that is, $a^{-1}b\in H$. Thus the only left coset containing any given element $b$ is $bH$. This proves the partition assertion.

> continued in proofs/imp.coset-partition.en.2.md
