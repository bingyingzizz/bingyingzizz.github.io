# imp.cartesian-set-product · implication · reviewed translation

def.product + thm.product + prop.ordered-pair-equality ⇒ prop.cartesian-product-is-set-product

Direct verification of the universal property of the product

By `thm.product`, $X\times Y$ exists with projections $\pi_1,\pi_2$. Given $f:Z\to X$ and $g:Z\to Y$, set $h(z)=(f(z),g(z))$; then $\pi_1\circ h=f$ and $\pi_2\circ h=g$. If $h'$ also satisfies these conditions, then for every $z$, the two components of $h'(z)$ are $f(z),g(z)$. By `prop.ordered-pair-equality`, $h'(z)=h(z)$, hence $h'=h$. This is precisely the universal property of the product, so the product in $\mathbf{Set}$ is the Cartesian product. ∎

[Chinese original](./imp.cartesian-set-product.md)
