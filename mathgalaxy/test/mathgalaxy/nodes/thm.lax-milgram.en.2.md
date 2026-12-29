# Lax–Milgram theorem　`thm.lax-milgram`
English entry · root `../`
[in graph](../#n=thm.lax-milgram)　·　[Chinese page (authoritative)](./thm.lax-milgram.md)

1. **Sesquilinearity:** $L$ is linear in the first variable and conjugate-linear in the second (the inner product is also linear in the first variable).
2. **Boundedness:** There is $M > 0$ such that $|L(x, y)| \le M \|x\| \, \|y\|$ for every $x, y \in H$.
3. **Lower bound on the modulus of the diagonal values:** There is $\delta > 0$ such that $|L(x, x)| \ge \delta \|x\|^{2}$ for every $x \in H$.

Under (1) and (2) there is a unique $A \in B(H)$ such that

$$L(x, y) = \langle x, A y \rangle \qquad (x, y \in H),$$

and $\|A\| \le M$. Under (3), $A$ is also invertible, with $A^{-1} \in B(H)$, and

> continued in nodes/thm.lax-milgram.en.3.md
