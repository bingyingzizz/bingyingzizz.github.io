# imp.image-kernel-cokernel · implication · reviewed translation

def.image + def.kernel-cokernel + prop.abelian-category-criteria ⇒ prop.image-kernel-cokernel

Normality of monomorphisms and epimorphisms

By `prop.abelian-category-criteria`, letting $m=\ker(\operatorname{coker} f)$ and $q=\operatorname{coker}(\ker f)$, we have $f=mcq$, where $c$ is an isomorphism, so $e=cq$ is epic.

If also $f=m'e'$ with $m'$ monic, let $p'=\operatorname{coker}m'$. From $p'f=0$ we get $p'me=0$, and cancelling $e$ gives $p'm=0$. Since $m'$ is the kernel of its own cokernel, by `def.kernel-cokernel` there is a unique $u$ with $m'u=m$. Cancelling $m'$ from $m'ue=m'e'$ gives $ue=e'$. This is exactly the minimality required by `def.image`.

> continued in proofs/imp.image-kernel-cokernel.en.2.md
