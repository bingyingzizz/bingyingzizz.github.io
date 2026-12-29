# imp.exact-to-triangle · implication · draft translation

By `def.mapping-cone`, write the terms of the cone as $K^{n+1}\oplus L^n$ and set $\varphi(k,l)=g(l)$. By $gf=0$ we see that $\varphi$ is a chain map. Since $f$ is the kernel of $g$ and the latter is degreewise epic, this chain map from the cone to the third complex is also degreewise epic. By the universal property of kernels, the degreewise map $(k,a)\mapsto(k,f(a))$ gives an isomorphism onto $\ker\varphi$ and sends the differential $(-dk,k+da)$ to $(-dk,f(k)+df(a))$, so its kernel complex is isomorphic to $M(1_K)$. By `prop.homotopy-equivalence-cone`, the cone $M(1_K)$ of the identity map is contractible; by `prop.contractible-complex-acyclic` this kernel complex is therefore acyclic.

> continued in proofs/imp.exact-to-triangle.en.3.md
