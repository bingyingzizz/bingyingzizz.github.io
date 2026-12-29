# imp.ac-epsilon-delta · implication · reviewed translation

**$(\implies )$ Proof by contradiction.** Suppose some $\varepsilon > 0$ exists such that for **every** $n$ one can find $E_n \in \mathcal{M}$ satisfying

$$\mu(E_n) < 2^{-n}, \quad  \nu(E_n) \ge \varepsilon$$

Put

$$F_k = \bigcup_{n \ge k} E_n, \quad  F = \bigcap_k F_k$$

Then $\mu(F)\le\mu(F_k)\le\sum_{n\ge k}2^{-n}=2^{1-k}\to0$, so $\mu(F)=0$.

On the other hand $\nu(F_k) \ge \nu(E_k) \ge \varepsilon$ holds for every $k$. By finiteness of $\nu$ and continuity of measure from above ($F_k \searrow  F$, first term finite), we obtain

$$\nu(F) = \lim_k \nu(F_k) \ge \varepsilon > 0$$

> continued in proofs/imp.ac-epsilon-delta.en.3.md
