# Schwartz space　`def.schwartz-space`
English entry · root `../`
[in graph](../#n=def.schwartz-space)　·　[Chinese page (authoritative)](./def.schwartz-space.md)

Here $f$ is **complex-valued**, and $f^{(n)}$ is the $n$th derivative of a complex-valued function of a real variable (differentiate real and imaginary parts separately). Write $p_{n,k}(f)=\sup_{x\in\mathbb R}|x|^k|f^{(n)}(x)|$, with the first index the derivative order and the second index the weight exponent.
Equivalently, for every pair $n,k\in\mathbb N_0$ there is a constant $C_{n,k}\ge0$ (depending on $f,n,k$) such that $|f^{(n)}(x)|\le C_{n,k}(1+|x|)^{-k}$ for all $x$. ($\implies$: $(1+|x|)^k\le 2^k(1+|x|^k)$, hence $(1+|x|)^k|f^{(n)}|\le 2^k(\sup|f^{(n)}|+\sup|x|^k|f^{(n)}|)$; use $|x|^k\le(1+|x|)^k$ for the converse.)

> continued in nodes/def.schwartz-space.en.3.md
