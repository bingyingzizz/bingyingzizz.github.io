# dep.modulehom-submodule · implication · draft translation

def.module-hom + def.module-kernel + def.module-image + def.submodule ⇒ prop.module-kernel-image

Checking closure under differences and scalar multiplication

Let $f : M \to N$ be an $R$-module homomorphism. Since $f(0)=0$, we have $0\in \ker f$. If $x, y \in \ker f$ and $r \in R$, then $f(x-y)=0$ and $f(rx) = r f(x) = 0$, so $\ker f \le M$ is a submodule. Similarly, for any $x, y$ in the domain, $f(x-y) = f(x)-f(y)$ lies in the image, $r f(x) = f(rx)$ lies in the image, and $0 = f(0)$ lies in the image, so $\operatorname{im} f \le N$ is a submodule.

> continued in proofs/dep.modulehom-submodule.en.2.md
