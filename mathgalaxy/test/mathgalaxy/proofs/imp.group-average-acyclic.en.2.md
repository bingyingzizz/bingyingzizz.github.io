# imp.group-average-acyclic · implication · draft translation

By `prop.invariants-evaluation`, taking invariants preserves kernels, since the fixed elements of the kernel are exactly the fixed elements of the original module that map to zero. Given a surjection $M\to N$ and $y\in N^G$, choose a preimage $x$. By `prop.group-average-projection`, the average $|G|^{-1}\sum_{g\in G}gx$ is invariant because left multiplication permutes the summation index, and its image is still $y$. Hence taking invariants also preserves surjections. Applying the invariants functor to an injective resolution leaves it exact in positive degrees, so higher group cohomology vanishes by definition.

[Chinese original](./imp.group-average-acyclic.md)
