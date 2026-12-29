# imp.compact-vs-sequential · implication · draft translation

**The ordinal space is sequentially compact.** Given any sequence of ordinals, first choose the index of the first occurrence of the minimum of the entire sequence. Then successively choose the index of the first occurrence of the minimum of the tail after the previous index. The resulting subsequence $(\beta_k)$ is nondecreasing. By `prop.ordinal-successor-limit`, its supremum is the ordinal $\beta=\bigcup_k\beta_k$. By countable choice and `prop.countable-union`, $\beta$ is at most countable, so $\beta<\omega_1$. If a term equals $\beta$, the subsequence is constantly $\beta$ from that term onward. Otherwise $\beta>0$, and every neighborhood of $\beta$ contains an interval $(\alpha,\beta]$, wher

> continued in proofs/imp.compact-vs-sequential.en.4.md
