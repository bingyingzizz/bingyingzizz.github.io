# imp.real-uncountable · implication · draft translation

**② Completeness gives a common point.** Set $A := \{a_n\}$. The set $A$ is nonempty (since $a_0 = 0$) and bounded above (by $1$), so the **least-upper-bound property** gives $a := \sup A$.

**We have $a \in I_n$ for every $n$.** On the one hand, $a \ge a_n$ because it is an upper bound. On the other, for $k<n$ we have $a_k\le a_n\le b_n$, and for $k \ge n$ we have $a_k \le b_k \le b_n$. Thus $b_n$ is an upper bound for $A$, giving $a \le b_n$.

**③ Contradiction.** By ①, $x_n \notin I_n$, whereas by ②, $a \in I_n$. Hence $a \ne x_n$ for **every** $n$. But $a \in \mathbb{R} = \{x_1, x_2, \ldots\}$, contradicting the assumption that the sequence exhausts $\mathbb{R}$.

> continued in proofs/imp.real-uncountable.en.5.md
