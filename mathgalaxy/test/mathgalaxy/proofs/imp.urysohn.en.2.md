# imp.urysohn · implication · reviewed translation

**Constructing a function from normality.** Suppose $X$ is normal and $A,B$ are disjoint closed sets. By `prop.normal-shrink`, whenever a closed set $C$ lies in an open set $V$, there is an open set $U$ satisfying $C\subseteq U\subseteq\overline U\subseteq V$. Use `thm.wellordering` to well-order the family of open sets. At each shrinking step, take the first suitable $U$, making every choice uniquely determined. Set $U_1=X\setminus B$; first choose between $A$ and $U_1$ the set $U_0$. Then repeatedly, for adjacent indices $s<t$, insert between $\overline{U_s}$ and $U_t$ the set $U_{(s+t)/2}$. Consequently, for dyadic rationals in $[0,1]$ with $s<t$, we have $\overline{U_s}\subseteq U_t$.

> continued in proofs/imp.urysohn.en.3.md
