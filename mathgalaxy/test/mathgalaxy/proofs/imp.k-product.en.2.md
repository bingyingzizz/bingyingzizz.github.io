# imp.k-product · implication · draft translation

**First formula.** By `def.k-topology`, the $k$-topology is determined by which maps from compact Hausdorff pieces are continuous. The key is a pointwise fact:
- **For $T$ compact Hausdorff, $g : T \to X$ is continuous $\iff$ $g : T \to kX$ is continuous.** One direction is immediate ($kX$ has the finer topology); the other follows from the definition of the open sets of $kX$: $U \subseteq kX$ is open $\iff$ its pullback along every compact Hausdorff map is open; taking $g$ gives that $g^{-1}(U)$ is open.
- By `prop.product-continuity`, for compact Hausdorff $T$: $(g_{1}, g_{2}) : T \to X \times Y$ is continuous $\iff$ $g_{1} : T\to X$ and $g_{2} : T \to Y$ are both continuous $\iff$ $g_{1} : T \to kX$ and $g_{2}$ are 

> continued in proofs/imp.k-product.en.3.md
