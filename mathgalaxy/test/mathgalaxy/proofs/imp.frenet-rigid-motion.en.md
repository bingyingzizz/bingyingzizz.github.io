# imp.frenet-rigid-motion · implication · draft translation

def.frenet-frame + prop.unitary-matrix-criteria + prop.cross-product-laws + thm.derivative-rules + def.arc-length + prop.unit-speed-parametrization ⇒ prop.frenet-rigid-motion

Differentiate the transformed curve, and compute the binormal with the formula for cross products under orthogonal matrices

Applying `thm.derivative-rules` componentwise gives $(F\circ\gamma)'=RT$ and $(F\circ\gamma)''=RT'$. By `prop.unitary-matrix-criteria`, $R$ preserves inner products and norms, so $\|RT\|=1$, and the curvature of $F\circ\gamma$ is $\|RT'\|=\|T'\|=\kappa$.

> continued in proofs/imp.frenet-rigid-motion.en.2.md
