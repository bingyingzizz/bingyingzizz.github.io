# imp.module-category-properties · implication · draft translation

For $f:M\to N$, `prop.module-kernel-image` shows that the kernel and image are submodules. By `def.kernel-cokernel`, the inclusion of the kernel submodule is the kernel, since any map annihilated by $f$ uniquely corestricts to that submodule. By `prop.quotient-module-construction`, the projection $N\to N/f(M)$ is a surjective homomorphism with kernel $f(M)$, so its composite with $f$ is zero. By `prop.quotient-module-universal`, a morphism satisfying $gf=0$, i.e. $f(M)\subseteq\ker g$, written $g$, factors uniquely through the projection, making it the cokernel. Its kernel is the image submodule inclusion. Similarly, the cokernel of the kernel is the projection onto $M/\ker f$.

> continued in proofs/imp.module-category-properties.en.4.md
