# imp.mg4h1-group-hom-injective · implication · draft translation

def.group-hom + def.group-kernel + prop.group-hom-laws ⇒ lem.group-hom-injective

Reduce equality of two images to membership of one element in the kernel

Since group homomorphisms preserve identities and inverses, $\varphi(e_G)=e_H$ and $\varphi(h^{-1})=\varphi(h)^{-1}$. If $\varphi$ is injective, then $\varphi(g)=e_H=\varphi(e_G)$ implies $g=e_G$. Conversely, if the kernel is trivial and $\varphi(g)=\varphi(h)$, the multiplicative property of the homomorphism gives $\varphi(h^{-1}g)=\varphi(h)^{-1}\varphi(g)=e_H$. Hence $h^{-1}g=e_G$, and therefore $g=h$.

Let $\varphi:G\to H$ be a group homomorphism. Then $\varphi$ is injective if and only if $\ker\varphi=\{e_G\}$.

[Chinese original](./imp.mg4h1-group-hom-injective.md)
