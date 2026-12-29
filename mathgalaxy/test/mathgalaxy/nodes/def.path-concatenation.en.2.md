# Concatenation of paths, reverse paths and constant paths　`def.path-concatenation`
English entry · root `../`
[in graph](../#n=def.path-concatenation)　·　[Chinese page (authoritative)](./def.path-concatenation.md)

$$(\alpha * \beta)(t) = \alpha(2t) \quad (0 \le t \le \tfrac{1}{2}),$$
$$(\alpha * \beta)(t) = \beta(2t - 1) \quad (\tfrac{1}{2} \le t \le 1).$$

At $t=\tfrac12$ both expressions take value $x_1$. By `prop.pasting-closed-cover`, $\alpha * \beta$ is continuous and is therefore a path from $x_{0}$ to $x_{2}$.

The **reverse path** of $\alpha$ is $\bar{\alpha}(t) := \alpha(1 - t)$, from $x_1$ to $x_0$. The **constant path** at $x\in X$ is $e_{x}(t):=x$.

> continued in nodes/def.path-concatenation.en.3.md
