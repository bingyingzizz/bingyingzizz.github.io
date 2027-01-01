# imp.choice-implies-countable-choice · implication · reviewed translation

ax.choice + ax.repl ⇒ prop.choice-implies-countable-choice

Choose a choice function on the range of the sequence of sets

Let $(A_n)_{n\in\mathbb N}$ be a sequence of nonempty sets. By `ax.repl`, $F=\{A_n:n\in\mathbb N\}$ is a set, all of whose elements are nonempty. Use `ax.choice` to obtain a choice function on $F$, denoted $c$, and define $f(n)=c(A_n)$. Every $n$ satisfies $f(n)\in A_n$. When $A_m=A_n$, the same element is chosen at both indices; the conclusion is unchanged. ∎

[Chinese original](./imp.choice-implies-countable-choice.md)
