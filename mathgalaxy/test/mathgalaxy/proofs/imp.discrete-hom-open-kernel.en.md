# imp.discrete-hom-open-kernel · implication · draft translation

def.topological-group + prop.topological-group-translations + def.continuous-map + def.group-kernel ⇒ prop.discrete-hom-open-kernel

Express each nonempty fiber as a translate of the kernel

Singletons of $D$ are open, so when $f$ is continuous, $\ker f=f^{-1}(\{e\})$ is open.

Conversely, suppose $\ker f$ is open. For $d\in D$, the fiber $f^{-1}(\{d\})$ is either empty or contains some $g$, in which case it equals the coset $g\ker f$, the image of $\ker f$ under left translation $L_g$. By `prop.topological-group-translations`, $L_g$ is a homeomorphism, so every fiber is open. The preimage of any subset of $D$ is a union of fibers and hence open. Thus $f$ is continuous. ∎

[Chinese original](./imp.discrete-hom-open-kernel.md)
