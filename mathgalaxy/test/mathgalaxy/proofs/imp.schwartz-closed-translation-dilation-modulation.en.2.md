# imp.schwartz-closed-translation-dilation-modulation · implication · reviewed translation

**(1) Translation.** The function $g(x)=f(x+h)$ is smooth and $g^{(n)}(x)=f^{(n)}(x+h)$ by the chain rule. Use $|x|\le|x+h|+|h|$ and `thm.binomial` to obtain
$$|x|^k|g^{(n)}(x)|\le\sum_{j=0}^k\binom kj|h|^{k-j}\,|x+h|^j\,|f^{(n)}(x+h)|\le\sum_{j=0}^k\binom kj|h|^{k-j}p_{n,j}(f)<\infty .$$

**(2) Dilation.** The function $g(x)=f(\delta x)$ is smooth; induction using the chain rule gives $g^{(n)}(x)=\delta^nf^{(n)}(\delta x)$. Consequently $|x|^k|g^{(n)}(x)|=\delta^{n-k}\,|\delta x|^k|f^{(n)}(\delta x)|\le\delta^{n-k}p_{n,k}(f)<\infty$.

> continued in proofs/imp.schwartz-closed-translation-dilation-modulation.en.3.md
