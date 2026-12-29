# imp.regular-epi-kernel-pair · implication · draft translation

def.regular-epi + def.fibered-product + def.equalizer ⇒ prop.regular-epi-kernel-pair

Factoring the given parallel pair through the kernel pair

By `def.regular-epi`, choose $a,b:W\rightrightarrows X$ such that $e$ is their coequalizer. Write the kernel-pair projections as $p_1,p_2$. By construction $ep_1=ep_2$. Since $ea=eb$, the universal property of the fiber product gives $c:W\to X\times_ZX$ with $p_1c=a$ and $p_2c=b$.

Let $g:X\to T$ satisfy $gp_1=gp_2$. Then $ga=gp_1c=gp_2c=gb$, so there exists a unique $h:Z\to T$ with $he=g$. This is exactly the required universal property. ∎

[Chinese original](./imp.regular-epi-kernel-pair.md)
