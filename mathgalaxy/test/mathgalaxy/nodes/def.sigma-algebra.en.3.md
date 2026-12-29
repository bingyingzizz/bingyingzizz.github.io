# sigma-algebra　`def.sigma-algebra`
English entry · root `../`
[in graph](../#n=def.sigma-algebra)　·　[Chinese page (authoritative)](./def.sigma-algebra.md)

## Statement · **draft**
Let $X$ be a set and $\mathfrak{A} \subseteq \mathcal{P}(X)$. Then $\mathfrak{A}$ is a **$\sigma$-algebra** on $X$ if and only if all three conditions hold:

1. **Contains the ambient set:** $X \in \mathfrak{A}$
2. **Closed under complements:** $A \in \mathfrak{A} \implies A^c := X \setminus A \in \mathfrak{A}$
3. **Closed under countable unions:** $A_1, A_2, \ldots \in \mathfrak{A} \implies \bigcup_{n=1}^{\infty} A_n \in \mathfrak{A}$

The pair $(X, \mathfrak{A})$ is called a **measurable space**, and elements of $\mathfrak{A}$ are called **measurable sets**.

> continued in nodes/def.sigma-algebra.en.4.md
