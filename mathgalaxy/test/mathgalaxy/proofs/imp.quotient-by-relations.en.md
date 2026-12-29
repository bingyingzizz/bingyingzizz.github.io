# imp.quotient-by-relations · implication · reviewed translation

prop.group-normal-closure + prop.quotient-group-construction + lem.group-hom-kernel-normal + prop.quotient-group-universal ⇒ prop.quotient-by-relations

Checking relations using normality of the kernel

By `prop.group-normal-closure`, $N$ is the smallest normal subgroup containing $R$. Thus `prop.quotient-group-construction` gives a surjective homomorphism $q$ with $\ker q=N$.

By `prop.quotient-group-universal`, the required factorization exists if and only if $N\subseteq\ker u$, and is then unique. This inclusion implies $R\subseteq\ker u$. Conversely, if every $r\in R$ maps to the identity, then $R\subseteq\ker u$. By `lem.group-hom-kernel-normal`, $\ker u$ is normal, so it also contains $N$.

[Chinese original](./imp.quotient-by-relations.md)
