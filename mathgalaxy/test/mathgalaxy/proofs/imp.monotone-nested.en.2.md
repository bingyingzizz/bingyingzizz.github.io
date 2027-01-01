# imp.monotone-nested · implication · draft translation

1. From $I_{n+1} \subseteq I_n$ we obtain $a_1 \le a_2 \le \cdots$ and $b_1 \ge b_2 \ge \cdots$. Thus $\{a_n\}$ is increasing and bounded above by $b_1$, while $\{b_n\}$ is decreasing and bounded below by $a_1$.
2. By the bounded monotone sequence theorem, $a_n \to a$ and $b_n \to b$, where $a = \sup_n a_n$ and $b = \inf_n b_n$.
3. For arbitrary $m, n$ take $k = \max\{m, n\}$. Nestedness gives $a_m \le a_k \le b_k \le b_n$. Hence each $b_n$ is an upper bound of $\{a_m\}$, so $a \le b_n$ and consequently $a \le b$. From $a_n \le a \le b \le b_n$ we get $0 \le b - a \le b_n - a_n$ for every $n$. Since $b_n - a_n \to 0$, $b - a$ is smaller than every positive number, hence $a = b$

> continued in proofs/imp.monotone-nested.en.3.md
