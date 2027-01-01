# Schwartz space　`def.schwartz-space`
English entry · root `../`
[in graph](../#n=def.schwartz-space)　·　[Chinese page (authoritative)](./def.schwartz-space.md)

The constant $C_{n,k}$ **cannot be omitted**: the inequality without a constant $|f^{(n)}(x)|\le(1+|x|)^{-k}$ fails for $f=10e^{-x^2}$ at $x=0$ ($10>1$), but $10e^{-x^2}\in\mathcal S(\mathbb R)$. Even restricting to $n,k\ge1$ does not allow every constant to be $1$: $f=10x\,e^{-x^2}\in\mathcal S(\mathbb R)$, $f'(0)=10>1$.

## Statement · **reviewed**
The **Schwartz space** is defined by

$$\mathcal S(\mathbb R)=\Bigl\{f\in C^\infty(\mathbb R;\mathbb C)\ :\ \forall n,k\in\mathbb N_0,\ \ \sup_{x\in\mathbb R}|x|^k\,|f^{(n)}(x)|<\infty\Bigr\}.$$

> continued in nodes/def.schwartz-space.en.4.md
