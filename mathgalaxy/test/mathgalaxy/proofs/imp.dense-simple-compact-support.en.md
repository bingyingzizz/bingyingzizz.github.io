# imp.dense-simple-compact-support · implication · reviewed translation

thm.simple-approximation + thm.dct + def.lp-norm + prop.nonnegative-integral-order ⇒ prop.dense-simple-compact-support

Approximation by simple functions after truncation

Given $f\in L^p$ choose an everywhere finite measurable representative. We must control two issues simultaneously. Use level sets to exclude the region where values are small but the measure may be infinite, then restrict simple functions to the retained set.

Put $E_n=\{|f|>1/n\}$. On $E_n$ we have $1\le n^p|f|^p$, so
$$\mu(E_n)\le n^p\int_{E_n}|f|^p\,\mathrm d\mu\le n^p\|f\|_p^p<\infty.$$

> continued in proofs/imp.dense-simple-compact-support.en.2.md
