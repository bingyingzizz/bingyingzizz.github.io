# imp.module-category-properties · implication · draft translation

The image here satisfies the universal property of `def.image`. Suppose $f=mh$ and $m:L\to N$ is monic. Then $m$ is injective: if $m(a)=m(b)$, the two maps from $R$ into $L$, namely $r\mapsto ra$ and $r\mapsto rb$, agree after composition with $m$; cancel $m$ and evaluate at $r=1$ to see $a=b$. So the map $f(x)\mapsto h(x)$ is well-defined, and by linearity of $h$ it is a module homomorphism; this is the unique map making both triangles commute. Thus the comparison map from the cokernel of the kernel to the kernel of the cokernel is $M/\ker f\to f(M)$, an isomorphism by `thm.first-iso-module`. This verifies the third criterion of `prop.abelian-category-criteria`.

> continued in proofs/imp.module-category-properties.en.5.md
