# imp.first-iso · implication · reviewed translation

def.group-kernel + def.group-image + lem.group-hom-kernel-normal + prop.quotient-group-universal + lem.group-hom-injective + prop.coset-partition + prop.group-hom-laws ⇒ thm.first-iso

Factoring through the quotient by the kernel

Let $K=\ker\varphi$ be the kernel of the group homomorphism. By `lem.group-hom-kernel-normal`, $K$ is normal and the image of the homomorphism is a subgroup. Restrict the codomain to the image. By `prop.quotient-group-universal` there is a unique homomorphism $\bar\varphi:G/K\to\operatorname{im}\varphi$ satisfying $\bar\varphi(gK)=\varphi(g)$. It is surjective, and $\bar\varphi(gK)=e$ if and only if $g\in K$, that is, $gK=K$. By `lem.group-hom-injective` it is also injective and hence an isomorphism.

> continued in proofs/imp.first-iso.en.2.md
