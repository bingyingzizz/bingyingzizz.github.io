# imp.local-field-complete · implication · reviewed translation

def.local-valued-field + thm.metric-compact-equiv ⇒ prop.local-field-complete

Place the tail of a Cauchy sequence in a translate of a compact neighborhood

By `def.local-valued-field`, zero has a compact neighborhood $C$. Choose $\varepsilon>0$ with $B(0,\varepsilon)\subseteq C$. If $(x_n)$ is a Cauchy sequence, some $N$ satisfies $|x_n-x_N|<\varepsilon$ for every $n\ge N$. Thus the tail lies in $x_N+C$.

Translation preserves distance, so $x_N+C$ is compact. By `thm.metric-compact-equiv`, it is complete as a metric space. The tail converges there, and the original sequence therefore converges in $F$.

[Chinese original](./imp.local-field-complete.md)
