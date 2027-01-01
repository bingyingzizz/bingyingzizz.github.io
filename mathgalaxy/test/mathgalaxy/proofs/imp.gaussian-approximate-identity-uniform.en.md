# imp.gaussian-approximate-identity-uniform · implication · draft translation

def.convolution-pointwise + thm.gaussian-kernels-good + prop.lebesgue-euclidean-boxes + def.uniform-continuity + prop.integral-abs-ineq ⇒ thm.gaussian-approximate-identity-uniform

Uniform continuity controls the near part and kernel tails the far part

Put $M=\sup_x|f(x)|<\infty$. By `thm.gaussian-kernels-good`, $K_\delta$ is nonnegative and has mass one. Translation and reflection preserve Lebesgue length measure on the real line (half-open interval lengths are unchanged, using uniqueness in `prop.lebesgue-euclidean-boxes`), so

$$\int_{\mathbb R}|f(t)|K_\delta(x-t)\,dt\le M\int_{\mathbb R}K_\delta(t)\,dt=M.$$

> continued in proofs/imp.gaussian-approximate-identity-uniform.en.2.md
