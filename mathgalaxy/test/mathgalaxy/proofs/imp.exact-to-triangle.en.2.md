# imp.exact-to-triangle · implication · reviewed translation

By `def.mapping-cone`, write the terms of the cone as $K^{n+1}\oplus L^n$ and put $\varphi(k,l)=g(l)$. From $gf=0$ one sees that $\varphi$ is a chain map. Since $f$ is the kernel of $g$ and the latter is degreewise surjective, this chain map from the cone to the third complex is also degreewise surjective, and the degreewise map $(k,a)\mapsto(k,f(a))$ gives, by the universal property of kernels, an isomorphism onto $\ker\varphi$ and sends the differential $(-dk,k+da)$ to $(-dk,f(k)+df(a))$, so this kernel complex is isomorphic to $M(1_K)$. By `prop.homotopy-equivalence-cone`, the cone $M(1_K)$ of the identity map is contractible, and then by `prop.contractible-complex-acyclic` this kernel complex is acyclic.

> continued in proofs/imp.exact-to-triangle.en.3.md
