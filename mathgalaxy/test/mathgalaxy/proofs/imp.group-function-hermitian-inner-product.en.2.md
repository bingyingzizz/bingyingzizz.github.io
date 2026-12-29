# imp.group-function-hermitian-inner-product · implication · draft translation

Under pointwise addition and scalar multiplication, $\mathbb C^G$ is a complex vector space. The formula in `def.group-function-hermitian-inner-product` gives directly
$$(f+cu,h)_{\mathbb C}=(f,h)_{\mathbb C}+c(u,h)_{\mathbb C},\qquad (h,f)_{\mathbb C}=\overline{(f,h)_{\mathbb C}}.$$
A finite group contains the identity, so $|G|>0$. Hence
$$(f,f)_{\mathbb C}=\frac1{|G|}\sum_{g\in G}|f(g)|^2\ge0.$$
This finite sum of nonnegative real numbers vanishes if and only if $f(g)=0$ for every group element, that is, $f=0$. This verifies each axiom in `def.inner-product`. By `def.class-function` the class functions are closed under pointwise addition and scalar multiplication

> continued in proofs/imp.group-function-hermitian-inner-product.en.3.md
