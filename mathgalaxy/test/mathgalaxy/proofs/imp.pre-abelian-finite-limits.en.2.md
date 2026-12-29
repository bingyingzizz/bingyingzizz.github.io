# imp.pre-abelian-finite-limits · implication · draft translation

For parallel arrows $u,v$, the condition $ux=vx$ is equivalent to $(u-v)x=0$. Thus by `def.kernel-cokernel`, $\ker(u-v)$ is their equalizer. Dually, $\operatorname{coker}(u-v)$ is their coequalizer. Apply `prop.limit-construction` to finite diagrams to obtain the required limits and colimits.

Conversely, by `prop.zero-object-final-criterion`, a terminal object is a zero object; by `prop.biproduct-is-product`, binary products give direct sums, so the category is an additive category. Any $f$ together with the zero arrow of the same source and target forms a finite parallel diagram, whose equalizer and coequalizer are respectively the kernel and cokernel of $f$.

[Chinese original](./imp.pre-abelian-finite-limits.md)
