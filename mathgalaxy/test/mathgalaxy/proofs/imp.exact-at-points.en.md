# imp.exact-at-points · implication · draft translation

def.exact-sequence + def.abelian-category + def.kernel-cokernel + prop.equalizer-mono + prop.image-kernel-cokernel ⇒ prop.exact-at-points

Deriving exactness from cancellation at the ends and equality of image and kernel at the middle

**The ends.** The image of an arrow out of the zero object is the subobject given by the zero object, and the kernel of an arrow into the zero object is its entire source. Thus exactness at the left end is equivalent to $\ker i=0$, and at the right end to $\operatorname{im}p=M''$.

If $i$ is monic, $iu=0$ implies $u=0$, so its kernel is zero. Conversely, if the kernel is zero, $iu=iv$ gives $i(u-v)=0$, so $u-v$ factors through a zero object, i.e. $u=v$.

> continued in proofs/imp.exact-at-points.en.2.md
