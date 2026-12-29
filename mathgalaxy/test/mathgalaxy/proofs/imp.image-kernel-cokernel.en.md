# imp.image-kernel-cokernel · implication · draft translation

def.image + def.kernel-cokernel + prop.abelian-category-criteria ⇒ prop.image-kernel-cokernel

Normality of monomorphisms and epimorphisms

By `prop.abelian-category-criteria`, put $m=\ker(\operatorname{coker} f)$ and $q=\operatorname{coker}(\ker f)$. Then $f=mcq$, where $c$ is an isomorphism, so $e=cq$ is epic.

If there is another $f=m'e'$ with $m'$ monic, put $p'=\operatorname{coker}m'$. By $p'f=0$, $p'me=0$; cancel $e$ to get $p'm=0$. As $m'$ is the kernel of its own cokernel, by `def.kernel-cokernel` there is a unique $u$ with $m'u=m$. From $m'ue=m'e'$, cancel $m'$ to obtain $ue=e'$. This is precisely the minimality required in `def.image`.

> continued in proofs/imp.image-kernel-cokernel.en.2.md
