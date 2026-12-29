# imp.right-adjoint-injective · implication · draft translation

def.adjoint + def.projective-object + def.exact-functor + def.abelian-category + prop.equalizer-mono ⇒ prop.right-adjoint-injective

Transporting the extension problem across the adjunction to the left side

Suppose $I$ is injective and $i:A\to B$ monic. By `def.adjoint`, giving $a:A\to RI$ is equivalent to giving $a^\sharp:LA\to I$. Since $Li$ is monic, the preceding map into the injective object extends to $b^\sharp:LB\to I$. The adjunction bijection is natural in the source, so the corresponding $b:B\to RI$ satisfies $bi=a$. This proves injectivity. An exact left adjoint preserves kernels, and a monomorphism in an abelian category is the kernel of its cokernel, so its image is still monic.

[Chinese original](./imp.right-adjoint-injective.md)
