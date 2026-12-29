# imp.approximate-identity-schwartz · implication · draft translation

**Represent the difference.** $K_\delta\in\mathcal S$ (`prop.gaussian-schwartz`); by `prop.convolution-well-defined`(2), $(f*K_\delta)(x)=\int K_\delta(t)f(x-t)\,\mathrm{d}t$. By `thm.gaussian-kernels-good`(1), $f(x)=\int K_\delta(t)f(x)\,\mathrm{d}t$. Both integrals are finite, so linearity yields
$$(f*K_\delta)(x)-f(x)=\int_{\mathbb R}K_\delta(t)\bigl(f(x-t)-f(x)\bigr)dt .$$

> continued in proofs/imp.approximate-identity-schwartz.en.4.md
