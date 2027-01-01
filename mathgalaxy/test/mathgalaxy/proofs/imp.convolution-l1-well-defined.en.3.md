# imp.convolution-l1-well-defined · implication · draft translation

By `prop.completion-measurable-function`, choose finite-valued Borel measurable representatives of the two equivalence classes. The function $(x,t)\mapsto |f(t)g(x-t)|$ is nonnegative and Borel measurable because the coordinate and difference maps are continuous, as are multiplication and absolute value. By `cor.borel-product` it is measurable on the product Borel measurable space of the real lines. By `thm.tonelli` and translation invariance,

$$\int_{\mathbb R}\int_{\mathbb R}|f(t)g(x-t)|\,dt\,dx=\int_{\mathbb R}|f(t)|\left(\int_{\mathbb R}|g(x-t)|\,dx\right)dt=\|f\|_1\|g\|_1<\infty.$$

> continued in proofs/imp.convolution-l1-well-defined.en.4.md
