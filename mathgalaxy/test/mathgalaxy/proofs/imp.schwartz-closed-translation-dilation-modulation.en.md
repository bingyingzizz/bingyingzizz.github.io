# imp.schwartz-closed-translation-dilation-modulation · implication · draft translation

thm.derivative-rules + thm.binomial + def.exp-function + prop.exp-properties ⇒ prop.schwartz-closed-translation-dilation-modulation

Estimate weighted derivatives using the chain and product rules

Let $f\in\mathcal S(\mathbb R)$ and write $p_{n,k}(f)=\sup_x|x|^k|f^{(n)}(x)|<\infty$. For derivatives apply `thm.derivative-rules` separately to real and imaginary parts.

**(1) Translation.** $g(x)=f(x+h)$ is smooth, $g^{(n)}(x)=f^{(n)}(x+h)$ (chain rule). By $|x|\le|x+h|+|h|$ and `thm.binomial`,
$$|x|^k|g^{(n)}(x)|\le\sum_{j=0}^k\binom kj|h|^{k-j}\,|x+h|^j\,|f^{(n)}(x+h)|\le\sum_{j=0}^k\binom kj|h|^{k-j}p_{n,j}(f)<\infty .$$

> continued in proofs/imp.schwartz-closed-translation-dilation-modulation.en.2.md
